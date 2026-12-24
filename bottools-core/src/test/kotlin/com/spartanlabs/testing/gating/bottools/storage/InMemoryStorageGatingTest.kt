package com.spartanlabs.testing.gating.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.AccountKind
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.SubscriptionKind
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.storage.AccountLink
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.DuePosition
import com.spartanlabs.bottools.storage.ErasureReport
import com.spartanlabs.bottools.storage.GuildSetting
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.JobState
import com.spartanlabs.bottools.storage.KvEntry
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
import com.spartanlabs.bottools.storage.RecordedTime
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.storage.Subscription
import com.spartanlabs.bottools.storage.SubscriptionHealth
import com.spartanlabs.bottools.storage.SubscriptionKey
import com.spartanlabs.bottools.storage.SubscriptionSubject
import com.spartanlabs.bottools.storage.dueSubscriptionPages
import com.spartanlabs.bottools.storage.guildEntryPages
import com.spartanlabs.bottools.storage.guildSubscriptionPages
import com.spartanlabs.bottools.storage.pluginEntryPages
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.nanoseconds
import kotlin.time.Duration.Companion.seconds
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.flow.toList
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotEquals
import kotlin.test.assertSame
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Gating tests - the smoke cases of the stores and the erasure of [InMemoryStorage]: what is stored is read back, is
 * listed or scanned where the store has a list, changes as each record says, and is gone once it is removed or erased;
 * a text, a page limit, a threshold and a position outside their rules are refused; a [DataSetName] is made, read,
 * sorted and printed; each kind of [StorageException] carries what it says; an [ErasureReport] adds up; the page helpers
 * emit every page; and the stored values are equal by what they hold and print no stored text. The component tests hold
 * the rest of their behaviour.
 */
class InMemoryStorageGatingTest {

    private val storage = InMemoryStorage()

    //region What is stored is read back and removed
    @Test
    fun `an account link is stored, read and removed`() = runTest {
        val link = AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), "account")
        storage.link(link).getOrThrow()

        assertEquals(Result.success(link), storage.read(link.user, link.game))
        assertEquals(Result.success(true), storage.unlink(link.user, link.game))
        assertIs<StorageException.NotFound>(storage.read(link.user, link.game).exceptionOrNull())
    }

    @Test
    fun `a guild setting is stored, read and cleared`() = runTest {
        val guild = GuildId(1)
        val key = SettingKey("tracker.channel")
        storage.set(guild, key, "value").getOrThrow()

        assertEquals(Result.success("value"), storage.read(guild, key))
        assertEquals(Result.success(true), storage.clear(guild, key))
        assertIs<StorageException.NotFound>(storage.read(guild, key).exceptionOrNull())
    }

    @Test
    fun `a job's runs are recorded, read and cleared`() = runTest {
        val job = JobId("poll")
        val now = Instant.fromEpochMilliseconds(0)
        storage.recordStart(job, now).getOrThrow()
        storage.recordSuccess(job, now, now, "cursor").getOrThrow()

        assertEquals(1, storage.recordFailure(job, now).getOrThrow().consecutiveFailures)
        assertEquals("cursor", storage.read(job).getOrThrow().cursor)
        assertEquals(Result.success(true), storage.clear(job))
    }

    @Test
    fun `a plugin's entry is stored, updated, listed and removed`() = runTest {
        val key = KvKey(PluginId("trivia"), KvOwner.Guild(GuildId(1)), "score")
        storage.put(key, "1").getOrThrow()

        assertEquals(Result.success("12"), storage.update(key) { it + "2" })
        assertEquals(Result.success(listOf(KvEntry(key, "12"))), storage.entriesOfPlugin(key.plugin, limit = 1))
        assertEquals(Result.success(true), storage.remove(key))
        assertIs<StorageException.NotFound>(storage.read(key).exceptionOrNull())
    }
    //endregion

    //region Lists and scans
    @Test
    fun `account links are listed by user and by game`() = runTest {
        val link = AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), "account")
        storage.link(link).getOrThrow()

        assertEquals(Result.success(listOf(link)), storage.linksOf(link.user))
        assertEquals(Result.success(listOf(link)), storage.linksFor(setOf(link.user, UserId(2)), link.game))
    }

    @Test
    fun `a guild's settings and entries are listed`() = runTest {
        val setting = GuildSetting(GuildId(1), SettingKey("tracker.channel"), "value")
        val entry = KvEntry(KvKey(PluginId("trivia"), KvOwner.Member(setting.guild, UserId(1)), "score"), "1")
        storage.set(setting.guild, setting.key, setting.value).getOrThrow()
        storage.put(entry.key, entry.value).getOrThrow()

        assertEquals(Result.success(listOf(setting)), storage.settingsOf(setting.guild))
        assertEquals(Result.success(listOf(entry)), storage.entriesOfGuild(entry.key.plugin, setting.guild, limit = 1))
    }

    @Test
    fun `a plugin's entries of every kind of owner come in order on the largest page`() = runTest {
        val plugin = PluginId("trivia")
        val owners = listOf(
            KvOwner.Global,
            KvOwner.User(UserId(1)),
            KvOwner.Guild(GuildId(1)),
            KvOwner.Member(GuildId(1), UserId(1)),
        )
        val entries = owners.map { KvEntry(KvKey(plugin, it, "score"), "value of $it") }
        entries.reversed().forEach { storage.put(it.key, it.value).getOrThrow() }

        assertEquals(Result.success(entries), storage.entriesOfPlugin(plugin, limit = MAX_PAGE_LIMIT))
    }

    @Test
    fun `a plugin's scan goes on after its position, up to its limit`() = runTest {
        val entries = storeTwoGuilds()

        assertEquals(Result.success(entries.take(2)), storage.entriesOfPlugin(TRIVIA, limit = 2))
        assertEquals(
            Result.success(entries.subList(2, 4)),
            storage.entriesOfPlugin(TRIVIA, after = entries[1].key, limit = 2),
        )
        assertEquals(
            Result.success(entries.drop(3)),
            storage.entriesOfPlugin(TRIVIA, after = entries[2].key, limit = 3),
        )
    }

    @Test
    fun `a guild's scan goes on after its position, up to its limit and the guild's last entry`() = runTest {
        val entries = storeTwoGuilds()

        assertEquals(Result.success(entries.take(2)), storage.entriesOfGuild(TRIVIA, GuildId(1), limit = 2))
        assertEquals(
            Result.success(entries.subList(1, 3)),
            storage.entriesOfGuild(TRIVIA, GuildId(1), after = entries[0].key, limit = 2),
        )
        // The limit has room for one more, which would be the other guild's entry.
        assertEquals(
            Result.success(entries.subList(2, 4)),
            storage.entriesOfGuild(TRIVIA, GuildId(1), after = entries[1].key, limit = 3),
        )
    }

    @Test
    fun `entries and subscriptions are listed by the UTF-8 bytes of their texts`() = runTest {
        // In UTF-16 order the last two would change places.
        val texts = listOf("a", "b", "\u00E9", "\uFF5E", "\uD83D\uDE00")
        val guild = GuildId(1)
        texts.reversed().forEach { text ->
            val key = SubscriptionKey(guild, KEY.channel, NEWS, text)

            storage.put(KvKey(TRIVIA, KvOwner.Guild(guild), text), "1").getOrThrow()
            assertTrue(storage.subscribe(key, SubscriptionSubject.Nobody, millis(1)).isSuccess)
        }

        val ofPlugin = storage.entriesOfPlugin(TRIVIA, limit = 10).getOrThrow()
        val ofGuild = storage.entriesOfGuild(TRIVIA, guild, limit = 10).getOrThrow()
        val listed = storage.subscriptionsOf(guild, limit = 10).getOrThrow()
        val due = storage.subscriptionsDue(NEWS, millis(1), limit = 10).getOrThrow()

        listOf(ofPlugin, ofGuild).forEach { page -> assertEquals(texts, page.map { it.key.text }) }
        listOf(listed, due).forEach { page -> assertEquals(texts, page.map { it.key.target }) }
    }
    //endregion

    //region Job states
    @Test
    fun `a job's state holds the time of its start and no other`() = runTest {
        val job = JobId("poll")
        val now = Instant.fromEpochMilliseconds(1)
        val expected = JobState(job, RecordedTime.NotYet, RecordedTime.At(now), RecordedTime.NotYet, 0, "")
        storage.recordStart(job, now).getOrThrow()

        assertEquals(Result.success(expected), storage.read(job))
        assertEquals(now, RecordedTime.At(now).time)
    }

    @Test
    fun `a failure and a success each change the whole of a job's state as they should`() = runTest {
        val job = JobId("poll")
        val started = Instant.fromEpochMilliseconds(1)
        val retryAt = Instant.fromEpochMilliseconds(2)
        val succeeded = Instant.fromEpochMilliseconds(3)
        val dueAt = Instant.fromEpochMilliseconds(4)
        val laterRetryAt = Instant.fromEpochMilliseconds(5)
        val start = RecordedTime.At(started)
        val success = RecordedTime.At(succeeded)
        val failed = JobState(job, RecordedTime.At(retryAt), start, RecordedTime.NotYet, 1, "")
        val succeededAfter = JobState(job, RecordedTime.At(dueAt), start, success, 0, "cursor")
        val failedAgain = JobState(job, RecordedTime.At(laterRetryAt), start, success, 1, "cursor")
        storage.recordStart(job, started).getOrThrow()

        assertEquals(Result.success(failed), storage.recordFailure(job, retryAt))
        assertEquals(Result.success(failed), storage.read(job))
        storage.recordSuccess(job, succeeded, dueAt, "cursor").getOrThrow()
        assertEquals(Result.success(succeededAfter), storage.read(job))
        assertEquals(Result.success(failedAgain), storage.recordFailure(job, laterRetryAt))
        assertEquals(Result.success(failedAgain), storage.read(job))
    }
    //endregion

    //region Subscriptions
    @Test
    fun `a subscription is stored, read, kept when subscribed again and removed`() = runTest {
        val row = Subscription(KEY, ALICE, "cursor", SubscriptionHealth(NEVER, NEVER, millis(1), 0, "", paused = false))
        val fresh = SubscriptionHealth(NEVER, NEVER, millis(2), 0, "", paused = false)

        assertEquals(Result.success(row), storage.subscribe(KEY, ALICE, millis(1), "cursor"))
        assertEquals(Result.success(row), storage.read(KEY))
        assertEquals(Result.success(row), storage.subscribe(KEY, SubscriptionSubject.Nobody, millis(2), "other"))
        assertEquals(Result.success(true), storage.unsubscribe(KEY))
        assertEquals(Result.success(false), storage.unsubscribe(KEY))
        assertIs<StorageException.NotFound>(storage.read(KEY).exceptionOrNull())
        assertEquals(
            Result.success(Subscription(KEY, SubscriptionSubject.Nobody, "", fresh)),
            storage.subscribe(KEY, SubscriptionSubject.Nobody, millis(2)),
        )
    }

    @Test
    fun `a success and failures up to the pause each change the whole of a subscription as they should`() = runTest {
        val times = List(6) { RecordedTime.At(millis(it.toLong())) }
        val first = SubscriptionHealth(times[2], NEVER, millis(3), 1, "first", paused = false)
        val success = SubscriptionHealth(times[3], times[3], millis(4), 0, "", paused = false)
        val second = SubscriptionHealth(times[4], times[3], millis(5), 1, "second", paused = false)
        val third = Subscription(
            KEY,
            ALICE,
            "cursor",
            SubscriptionHealth(times[5], times[3], millis(6), 2, "third", paused = true),
        )
        assertTrue(storage.subscribe(KEY, ALICE, millis(1)).isSuccess)

        assertEquals(
            Result.success(Subscription(KEY, ALICE, "", first)),
            storage.recordFailure(KEY, millis(2), millis(3), "first", pauseAfter = 2),
        )
        assertEquals(Result.success(Unit), storage.recordSuccess(KEY, millis(3), millis(4), "cursor"))
        assertEquals(Result.success(Subscription(KEY, ALICE, "cursor", success)), storage.read(KEY))
        assertEquals(
            Result.success(Subscription(KEY, ALICE, "cursor", second)),
            storage.recordFailure(KEY, millis(4), millis(5), "second", pauseAfter = 2),
        )
        assertEquals(
            Result.success(third),
            storage.recordFailure(KEY, millis(5), millis(6), "third", pauseAfter = 2),
        )
        assertEquals(Result.success(third), storage.read(KEY))
        assertEquals(Result.success(emptyList()), storage.subscriptionsDue(NEWS, millis(9), limit = 10))
    }

    @Test
    fun `a pause and a resume each change the whole of a subscription as they should`() = runTest {
        val polled = RecordedTime.At(millis(2))
        val paused = SubscriptionHealth(polled, NEVER, millis(3), 1, "reason", paused = true)
        val resumed = SubscriptionHealth(polled, NEVER, millis(4), 0, "", paused = false)
        val row = Subscription(KEY, ALICE, "cursor", resumed)
        assertTrue(storage.subscribe(KEY, ALICE, millis(1), "cursor").isSuccess)
        assertTrue(storage.recordFailure(KEY, millis(2), millis(3), "error", pauseAfter = 5).isSuccess)

        assertEquals(Result.success(Unit), storage.pause(KEY, "reason"))
        assertEquals(Result.success(Subscription(KEY, ALICE, "cursor", paused)), storage.read(KEY))
        assertEquals(Result.success(Unit), storage.resume(KEY, millis(4)))
        assertEquals(Result.success(row), storage.read(KEY))
        assertEquals(Result.success(listOf(row)), storage.subscriptionsDue(NEWS, millis(4), limit = 1))
    }

    @Test
    fun `a paused subscription stays paused and listed whatever is recorded for it`() = runTest {
        val polled = RecordedTime.At(millis(2))
        val succeeded = SubscriptionHealth(polled, polled, millis(3), 0, "", paused = true)
        val failed = SubscriptionHealth(RecordedTime.At(millis(3)), polled, millis(4), 1, "error", paused = true)
        val row = Subscription(KEY, ALICE, "cursor", failed)
        assertTrue(storage.subscribe(KEY, ALICE, millis(1)).isSuccess)
        storage.pause(KEY, "reason").getOrThrow()

        assertEquals(Result.success(Unit), storage.recordSuccess(KEY, millis(2), millis(3), "cursor"))
        assertEquals(Result.success(Subscription(KEY, ALICE, "cursor", succeeded)), storage.read(KEY))
        assertEquals(
            Result.success(row),
            storage.recordFailure(KEY, millis(3), millis(4), "error", pauseAfter = 5),
        )
        assertEquals(Result.success(listOf(row)), storage.subscriptionsOf(KEY.guild, limit = 10))
        assertEquals(Result.success(emptyList()), storage.subscriptionsDue(NEWS, millis(9), limit = 10))
    }

    @Test
    fun `a guild's subscriptions are listed in pages`() = runTest {
        val guild = GuildId(1)
        assertTrue(storage.subscribe(keyIn(2, 1), SubscriptionSubject.Nobody, millis(1)).isSuccess)
        ROWS.reversed().forEach { assertTrue(storage.subscribe(it.key, it.subject, millis(1)).isSuccess) }

        assertEquals(Result.success(ROWS.take(2)), storage.subscriptionsOf(guild, limit = 2))
        assertEquals(Result.success(ROWS.drop(2)), storage.subscriptionsOf(guild, ROWS[1].key, limit = 2))
        assertEquals(Result.success(ROWS), storage.subscriptionsOf(guild, limit = MAX_PAGE_LIMIT))
    }

    @Test
    fun `the due subscriptions of a kind are read in pages`() = runTest {
        val (first, second) = listOf(1L, 2L).map { channel ->
            val health = SubscriptionHealth(NEVER, NEVER, millis(channel), 0, "", paused = false)

            Subscription(keyIn(1, channel), SubscriptionSubject.Nobody, "", health)
        }
        listOf(3L, 2L, 1L).forEach { channel ->
            val added = storage.subscribe(keyIn(1, channel), SubscriptionSubject.Nobody, millis(channel))

            assertTrue(added.isSuccess)
        }
        assertTrue(storage.subscribe(OTHER_KIND, SubscriptionSubject.Nobody, millis(1)).isSuccess)

        assertEquals(DuePosition(millis(1), first.key), first.duePosition)
        assertEquals(Result.success(listOf(first)), storage.subscriptionsDue(NEWS, millis(2), limit = 1))
        assertEquals(
            Result.success(listOf(second)),
            storage.subscriptionsDue(NEWS, millis(2), first.duePosition, limit = 2),
        )
    }
    //endregion

    //region Erasure
    @Test
    fun `erasing a person removes what is theirs and reports each dataset`() = runTest {
        val theirEntry = KvKey(TRIVIA, KvOwner.User(ALICE.user), "a")
        val globalEntry = KvKey(TRIVIA, KvOwner.Global, "a")
        val expected = ErasureReport(
            mapOf(DataSetName.AccountLinks to 1, DataSetName.Subscriptions to 1, DataSetName.ofPlugin(TRIVIA) to 1),
        )
        storage.link(LINK).getOrThrow()
        assertTrue(storage.subscribe(KEY, ALICE, millis(1)).isSuccess)
        assertTrue(storage.subscribe(keyIn(1, 2), SubscriptionSubject.Nobody, millis(1)).isSuccess)
        listOf(theirEntry, globalEntry).forEach { storage.put(it, "1").getOrThrow() }

        assertEquals(Result.success(expected), storage.eraseUser(ALICE.user))
        listOf(storage.read(LINK.user, LINK.game), storage.read(KEY), storage.read(theirEntry)).forEach {
            assertIs<StorageException.NotFound>(it.exceptionOrNull())
        }
        assertTrue(storage.read(keyIn(1, 2)).isSuccess)
        assertEquals(Result.success("1"), storage.read(globalEntry))
    }

    @Test
    fun `erasing a guild removes what is its own and reports each dataset`() = runTest {
        val guild = GuildId(1)
        val expected = ErasureReport(
            mapOf(DataSetName.GuildSettings to 1, DataSetName.Subscriptions to 1, DataSetName.ofPlugin(TRIVIA) to 2),
        )
        storage.set(guild, SettingKey("a"), "v").getOrThrow()
        listOf(KEY, keyIn(2, 1)).forEach { key ->
            assertTrue(storage.subscribe(key, SubscriptionSubject.Nobody, millis(1)).isSuccess)
        }
        listOf(KvOwner.Guild(guild), KvOwner.Member(guild, UserId(1))).forEach { owner ->
            storage.put(KvKey(TRIVIA, owner, "a"), "1").getOrThrow()
        }
        storage.link(LINK).getOrThrow()

        assertEquals(Result.success(expected), storage.eraseGuild(guild))
        assertEquals(Result.success(emptyList()), storage.settingsOf(guild))
        assertEquals(Result.success(emptyList()), storage.entriesOfGuild(TRIVIA, guild, limit = 1))
        assertIs<StorageException.NotFound>(storage.read(KEY).exceptionOrNull())
        assertTrue(storage.read(LINK.user, LINK.game).isSuccess)
        assertTrue(storage.read(keyIn(2, 1)).isSuccess)
    }

    @Test
    fun `an erasure of a store that holds nothing reports its fixed datasets with zeros`() = runTest {
        val ofPerson = ErasureReport(mapOf(DataSetName.AccountLinks to 0, DataSetName.Subscriptions to 0))
        val ofGuild = ErasureReport(mapOf(DataSetName.GuildSettings to 0, DataSetName.Subscriptions to 0))

        assertEquals(Result.success(ofPerson), storage.eraseUser(UserId(1)))
        assertEquals(Result.success(ofGuild), storage.eraseGuild(GuildId(1)))
    }

    @Test
    fun `reports add up, and the empty one adds nothing`() {
        val a = ErasureReport(mapOf(DataSetName.Subscriptions to 1))
        val b = ErasureReport(mapOf(DataSetName.Subscriptions to 2, DataSetName.AccountLinks to 3))

        assertEquals(ErasureReport(mapOf(DataSetName.AccountLinks to 3, DataSetName.Subscriptions to 3)), a + b)
        assertEquals(a, a + ErasureReport.Empty)
        assertEquals(emptyMap(), ErasureReport.Empty.counts)
    }
    //endregion

    //region Page helpers
    @OptIn(ExperimentalBotToolsApi::class)
    @Test
    fun `the page helpers emit the due and the listed subscriptions page by page`() = runTest {
        val pages = listOf(Result.success(ROWS.take(2)), Result.success(ROWS.drop(2)))
        ROWS.forEach { assertTrue(storage.subscribe(it.key, it.subject, millis(1)).isSuccess) }

        assertEquals(pages, storage.dueSubscriptionPages(NEWS, millis(1), 2).toList())
        assertEquals(pages, storage.guildSubscriptionPages(GuildId(1), 2).toList())
        assertEquals(listOf(Result.success(ROWS)), storage.dueSubscriptionPages(NEWS, millis(1)).toList())
    }

    @OptIn(ExperimentalBotToolsApi::class)
    @Test
    fun `the page helpers emit a plugin's entries page by page`() = runTest {
        val guild = GuildId(1)
        val entries = listOf("a", "b", "c").map { KvEntry(KvKey(TRIVIA, KvOwner.Guild(guild), it), it) }
        val pages = listOf(Result.success(entries.take(2)), Result.success(entries.drop(2)))
        entries.forEach { storage.put(it.key, it.value).getOrThrow() }

        assertEquals(pages, storage.pluginEntryPages(TRIVIA, 2).toList())
        assertEquals(pages, storage.guildEntryPages(TRIVIA, guild, 2).toList())
    }
    //endregion

    //region Failures and refusals
    @Test
    fun `a miss names the data it was looked for in`() = runTest {
        val misses = listOf(
            storage.read(UserId(1), GameId("dota2")) to DataSetName.AccountLinks,
            storage.read(GuildId(1), SettingKey("tracker.channel")) to DataSetName.GuildSettings,
            storage.read(JobId("poll")) to DataSetName.JobStates,
            storage.read(KvKey(TRIVIA, KvOwner.Global, "score")) to DataSetName.ofPlugin(TRIVIA),
            storage.read(KEY) to DataSetName.Subscriptions,
            storage.recordSuccess(KEY, millis(1), millis(2), "") to DataSetName.Subscriptions,
            storage.recordFailure(KEY, millis(1), millis(2), "", 1) to DataSetName.Subscriptions,
            storage.pause(KEY, "") to DataSetName.Subscriptions,
            storage.resume(KEY, millis(2)) to DataSetName.Subscriptions,
        )

        misses.forEach { (result, dataSet) ->
            assertEquals(dataSet, assertIs<StorageException.NotFound>(result.exceptionOrNull()).dataSet)
        }
    }

    @Test
    fun `a busy store's failure says how long the call waited`() {
        val failure: StorageException = StorageException.Busy(5.seconds)

        assertEquals(5.seconds, assertIs<StorageException.Busy>(failure).waited)
    }

    @Test
    fun `the other failure kinds carry what they say`() {
        val cause = IllegalStateException("below")
        val conflict = StorageException.Conflict(DataSetName.AccountLinks, "a reason")
        val tooNew = StorageException.SchemaTooNew(found = 7, supported = 5)

        assertEquals(DataSetName.AccountLinks to "a reason", conflict.dataSet to conflict.reason)
        assertEquals(7 to 5, tooNew.found to tooNew.supported)
        assertEquals("a detail", StorageException.Corrupt("a detail").detail)
        assertSame(cause, StorageException.Unexpected(cause).cause)
    }

    @Test
    fun `a text and a page limit outside their rules are refused`() = runTest {
        assertFailsWith<IllegalArgumentException> { storage.set(GuildId(1), SettingKey("a"), "\u0000") }
        assertFailsWith<IllegalArgumentException> { KvKey(PluginId("trivia"), KvOwner.Global, "") }
        assertFailsWith<IllegalArgumentException> { storage.entriesOfPlugin(PluginId("trivia"), limit = 0) }
    }

    @Test
    fun `a subscription's texts, a threshold and a position outside their rules are refused`() = runTest {
        val (now, next) = listOf(millis(1), millis(2))
        val guild = GuildId(1)
        val elsewhere = DuePosition(now, OTHER_KIND)

        listOf("", "a".repeat(2049)).forEach { target ->
            assertFailsWith<IllegalArgumentException> { SubscriptionKey(KEY.guild, KEY.channel, KEY.kind, target) }
        }
        assertFailsWith<IllegalArgumentException> { storage.subscribe(KEY, ALICE, now, "\u0000") }
        assertFailsWith<IllegalArgumentException> { storage.recordSuccess(KEY, now, next, "\u0000") }
        assertFailsWith<IllegalArgumentException> { storage.recordFailure(KEY, now, next, "\u0000", 1) }
        assertFailsWith<IllegalArgumentException> { storage.pause(KEY, "\u0000") }
        assertFailsWith<IllegalArgumentException> { storage.recordFailure(KEY, now, next, "", pauseAfter = 0) }
        assertFailsWith<IllegalArgumentException> { storage.subscriptionsOf(guild, limit = 0) }
        assertFailsWith<IllegalArgumentException> { storage.subscriptionsDue(NEWS, now, limit = MAX_PAGE_LIMIT + 1) }
        assertFailsWith<IllegalArgumentException> { storage.subscriptionsDue(NEWS, now, elsewhere, limit = 1) }
        assertFailsWith<IllegalArgumentException> { storage.subscriptionsOf(guild, keyIn(2, 1), limit = 1) }
        assertIs<StorageException.NotFound>(storage.read(KEY).exceptionOrNull())
    }

    @Test
    fun `a blank reason, a blank detail and a negative count of failures are refused`() {
        val never = RecordedTime.NotYet

        assertFailsWith<IllegalArgumentException> { StorageException.Conflict(DataSetName.JobStates, " ") }
        assertFailsWith<IllegalArgumentException> { StorageException.Corrupt(" ") }
        assertFailsWith<IllegalArgumentException> { JobState(JobId("poll"), never, never, never, -1, "") }
        assertFailsWith<IllegalArgumentException> { SubscriptionHealth(never, never, millis(1), -1, "", false) }
        assertFailsWith<IllegalArgumentException> { ErasureReport(mapOf(DataSetName.AccountLinks to -1)) }
    }
    //endregion

    //region Dataset names
    @Test
    fun `a dataset name is made for a plugin and read from text`() {
        assertEquals(Result.success(DataSetName.ofPlugin(PluginId("trivia"))), DataSetName.parse("kv.trivia"))
        assertIs<ValueFormatException>(DataSetName.parse("Kv").exceptionOrNull())
    }

    @Test
    fun `a dataset name sorts and prints as its text`() {
        val names = listOf(
            DataSetName.Subscriptions,
            DataSetName.JobStates,
            DataSetName.GuildSettings,
            DataSetName.AccountLinks,
        )

        assertEquals(
            "[core.account_links, core.guild_settings, core.job_states, core.subscriptions]",
            names.sorted().toString(),
        )
    }
    //endregion

    //region Stored values
    @Test
    fun `a stored time holds the whole millisecond it is in`() {
        // The most that can stand below a millisecond, so rounding up would show.
        val finer = millis(1) + 999_999.nanoseconds

        assertEquals(millis(1), RecordedTime.At(finer).time)
        assertEquals(millis(1), SubscriptionHealth(NEVER, NEVER, finer, 0, "", paused = false).nextPollAt)
        assertEquals(millis(1), DuePosition(finer, KEY).dueAt)
    }

    @Test
    fun `the stored values are equal by what they hold and print no stored text`() {
        val text = "sentinel-Zx9"
        val never = RecordedTime.NotYet
        val key = { KvKey(PluginId("trivia"), KvOwner.Global, text) }
        val target = { SubscriptionKey(KEY.guild, KEY.channel, KEY.kind, text) }
        val health = { error: String -> SubscriptionHealth(never, never, millis(1), 0, error, paused = false) }
        val values = listOf<() -> Any>(
            { AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), text) },
            { GuildSetting(GuildId(1), SettingKey("tracker.channel"), text) },
            { JobState(JobId("poll"), never, never, never, 0, text) },
            key,
            { KvEntry(key(), text) },
            target,
            { Subscription(KEY, ALICE, text, health("")) },
            { health(text) },
            { DuePosition(millis(1), target()) },
            { SubscriptionSubject.Nobody },
            { SubscriptionSubject.User(UserId(1)) },
            { ErasureReport(mapOf(DataSetName.AccountLinks to 1)) },
        )

        values.forEach { build ->
            assertEquals(build(), build())
            assertEquals(build().hashCode(), build().hashCode())
            assertFalse(text in build().toString())
        }
    }

    @Test
    fun `stored values that hold something else are not equal`() {
        val never = RecordedTime.NotYet
        val key = KvKey(TRIVIA, KvOwner.Global, "a")
        val target = { text: String -> SubscriptionKey(KEY.guild, KEY.channel, KEY.kind, text) }
        val health = { error: String -> SubscriptionHealth(never, never, millis(1), 0, error, paused = false) }
        val report = { count: Int -> ErasureReport(mapOf(DataSetName.AccountLinks to count)) }
        val pairs = listOf<(String) -> Any>(
            { AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), it) },
            { GuildSetting(GuildId(1), SettingKey("tracker.channel"), it) },
            { JobState(JobId("poll"), never, never, never, 0, it) },
            { KvKey(TRIVIA, KvOwner.Global, it) },
            { KvEntry(key, it) },
            target,
            { Subscription(KEY, ALICE, it, health("")) },
            health,
            { DuePosition(millis(1), target(it)) },
        )

        pairs.forEach { build -> assertNotEquals(build("a"), build("b")) }
        assertNotEquals<RecordedTime>(never, RecordedTime.At(Instant.fromEpochMilliseconds(0)))
        assertNotEquals<SubscriptionSubject>(SubscriptionSubject.Nobody, ALICE)
        assertNotEquals(report(1), report(2))
    }

    @Test
    fun `owners built apart are equal when they are the same owner and only then`() {
        val owners = listOf<() -> KvOwner>(
            { KvOwner.Global },
            { KvOwner.Guild(GuildId(1)) },
            { KvOwner.Guild(GuildId(2)) },
            { KvOwner.User(UserId(1)) },
            { KvOwner.User(UserId(2)) },
            { KvOwner.Member(GuildId(1), UserId(1)) },
            { KvOwner.Member(GuildId(1), UserId(2)) },
            { KvOwner.Member(GuildId(2), UserId(1)) },
        )

        owners.forEachIndexed { index, build ->
            assertEquals(build(), build())
            assertEquals(build().hashCode(), build().hashCode())
            owners.drop(index + 1).forEach { assertNotEquals(build(), it()) }
        }
    }
    //endregion

    // Four entries of guild 1 and one of guild 2, in the order of a scan, beside an entry of another plugin.
    private suspend fun storeTwoGuilds(): List<KvEntry> {
        val first = listOf("a", "b", "c", "d").map { KvEntry(KvKey(TRIVIA, KvOwner.Guild(GuildId(1)), it), it) }
        val entries = first + KvEntry(KvKey(TRIVIA, KvOwner.Guild(GuildId(2)), "a"), "elsewhere")
        val ofAnotherPlugin = KvEntry(KvKey(PluginId("polls"), KvOwner.Guild(GuildId(1)), "a"), "elsewhere")
        (entries + ofAnotherPlugin).reversed().forEach { storage.put(it.key, it.value).getOrThrow() }
        return entries
    }

    private companion object {
        val TRIVIA = PluginId("trivia")
        val NEWS = SubscriptionKind("news")
        val ALICE = SubscriptionSubject.User(UserId(1))
        val KEY = SubscriptionKey(GuildId(1), ChannelId(1), NEWS, "target")
        val OTHER_KIND = SubscriptionKey(GuildId(1), ChannelId(1), SubscriptionKind("other"), "target")
        val LINK = AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), "account")
        val NEVER = RecordedTime.NotYet

        // The subscriptions of guild 1 in the channels 1 to 3, never polled and due from one millisecond on.
        val ROWS = listOf(1L, 2L, 3L).map { channel ->
            val health = SubscriptionHealth(NEVER, NEVER, millis(1), 0, "", paused = false)

            Subscription(keyIn(1, channel), SubscriptionSubject.Nobody, "", health)
        }

        fun millis(value: Long): Instant = Instant.fromEpochMilliseconds(value)

        fun keyIn(guild: Long, channel: Long): SubscriptionKey =
            SubscriptionKey(GuildId(guild), ChannelId(channel), NEWS, "target")
    }
}
