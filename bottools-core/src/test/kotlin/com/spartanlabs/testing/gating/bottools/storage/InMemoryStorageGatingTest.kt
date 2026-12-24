package com.spartanlabs.testing.gating.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.AccountKind
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.storage.AccountLink
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.GuildSetting
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.JobState
import com.spartanlabs.bottools.storage.KvEntry
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
import com.spartanlabs.bottools.storage.RecordedTime
import com.spartanlabs.bottools.storage.StorageException
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.seconds
import kotlin.time.Instant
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
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Gating tests - the smoke cases of the stores: in each of the four of [InMemoryStorage], what is stored is read back,
 * is listed where the store has a list, and is gone once it is removed; a text and a page limit outside their rules are
 * refused; a [DataSetName] is made, read, sorted and printed; each kind of [StorageException] carries what it says; and
 * the stored values are equal by what they hold and print no stored text. The component tests hold the rest of their
 * behaviour.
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

    //region Failures and refusals
    @Test
    fun `a miss names the data it was looked for in`() = runTest {
        val misses = listOf(
            storage.read(UserId(1), GameId("dota2")) to DataSetName.AccountLinks,
            storage.read(GuildId(1), SettingKey("tracker.channel")) to DataSetName.GuildSettings,
            storage.read(JobId("poll")) to DataSetName.JobStates,
            storage.read(KvKey(TRIVIA, KvOwner.Global, "score")) to DataSetName.ofPlugin(TRIVIA),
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
    fun `a blank reason, a blank detail and a negative count of failures are refused`() {
        val never = RecordedTime.NotYet

        assertFailsWith<IllegalArgumentException> { StorageException.Conflict(DataSetName.JobStates, " ") }
        assertFailsWith<IllegalArgumentException> { StorageException.Corrupt(" ") }
        assertFailsWith<IllegalArgumentException> { JobState(JobId("poll"), never, never, never, -1, "") }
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
        val names = listOf(DataSetName.JobStates, DataSetName.GuildSettings, DataSetName.AccountLinks)

        assertEquals("[core.account_links, core.guild_settings, core.job_states]", names.sorted().toString())
    }
    //endregion

    //region Stored values
    @Test
    fun `the stored values are equal by what they hold and print no stored text`() {
        val text = "sentinel-Zx9"
        val never = RecordedTime.NotYet
        val key = { KvKey(PluginId("trivia"), KvOwner.Global, text) }
        val values = listOf<() -> Any>(
            { AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), text) },
            { GuildSetting(GuildId(1), SettingKey("tracker.channel"), text) },
            { JobState(JobId("poll"), never, never, never, 0, text) },
            key,
            { KvEntry(key(), text) },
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
        val pairs = listOf<(String) -> Any>(
            { AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), it) },
            { GuildSetting(GuildId(1), SettingKey("tracker.channel"), it) },
            { JobState(JobId("poll"), never, never, never, 0, it) },
            { KvKey(TRIVIA, KvOwner.Global, it) },
            { KvEntry(key, it) },
        )

        pairs.forEach { build -> assertNotEquals(build("a"), build("b")) }
        assertNotEquals<RecordedTime>(never, RecordedTime.At(Instant.fromEpochMilliseconds(0)))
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
    }
}
