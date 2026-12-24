package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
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
import com.spartanlabs.bottools.storage.ErasureReport
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
import com.spartanlabs.bottools.storage.RecordedTime
import com.spartanlabs.bottools.storage.Subscription
import com.spartanlabs.bottools.storage.SubscriptionHealth
import com.spartanlabs.bottools.storage.SubscriptionKey
import com.spartanlabs.bottools.storage.SubscriptionSubject
import com.spartanlabs.bottools.storage.UserDataEraser
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.hours
import kotlin.time.Instant
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.withContext
import kotlinx.coroutines.yield
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
import org.junit.jupiter.api.Test
//endregion

/**
 * The contract of [UserDataEraser], as tests that every implementation passes over all six ports: an erasure removes
 * what belongs to a person or to a guild from every store and nothing else; its report counts what went, with the fixed
 * sets of data always named; an erased subscription is not brought back by a poll that was under way, and what is
 * stored afterwards is there; no other call sees a part of the data gone; and a cancelled caller erases nothing.
 *
 * An implementation runs it with a subclass that overrides [openStorage]. Each test opens its own storages and none
 * waits for time to pass. The subclass closes what it opened.
 */
abstract class UserDataEraserContract {

    /**
     * Opens the storage under test, empty. A test calls it once for each storage it works on.
     *
     * @return the six ports of a storage that holds nothing.
     */
    protected abstract suspend fun openStorage(): StorageUnderTest

    //region what an erasure removes, and what it leaves
    @Test
    fun `erasing a person removes what is theirs in every guild and nothing else`() = runTest {
        val storage = openStorage()
        val theirs = ofPerson(ALICE)
        val others = ofPerson(BOB) + ofGuild(GUILD) + ofGuild(ELSEWHERE) + ofNobody()
        (theirs + others).forEach { it.store(storage) }

        assertEquals(Result.success(PERSON_REPORT), storage.eraser.eraseUser(ALICE))
        assertEquals(others, (theirs + others).filter { it.isIn(storage) })
    }

    @Test
    fun `erasing a guild removes what is its own and its members' and nothing else`() = runTest {
        val storage = openStorage()
        val everything = ofPerson(ALICE) + ofPerson(BOB) + ofGuild(GUILD) + ofGuild(ELSEWHERE) + ofNobody()
        val (theirs, others) = everything.partition { it.guild == GUILD }
        (theirs + others).forEach { it.store(storage) }

        assertEquals(Result.success(GUILD_REPORT), storage.eraser.eraseGuild(GUILD))
        assertEquals(others, (theirs + others).filter { it.isIn(storage) })
    }
    //endregion

    //region the report
    @Test
    fun `an erasure that finds nothing reports its fixed data sets with zeros`() = runTest {
        val storage = openStorage()

        assertEquals(Result.success(NOTHING_OF_PERSON), storage.eraser.eraseUser(ALICE))
        assertEquals(Result.success(NOTHING_OF_GUILD), storage.eraser.eraseGuild(GUILD))
    }

    @Test
    fun `erasing again finds nothing more`() = runTest {
        val storage = openStorage()
        (ofPerson(ALICE) + ofGuild(GUILD)).forEach { it.store(storage) }

        assertTrue(storage.eraser.eraseUser(ALICE).isSuccess)
        assertEquals(Result.success(NOTHING_OF_PERSON), storage.eraser.eraseUser(ALICE))
        assertTrue(storage.eraser.eraseGuild(GUILD).isSuccess)
        assertEquals(Result.success(NOTHING_OF_GUILD), storage.eraser.eraseGuild(GUILD))
    }
    //endregion

    //region what happens after an erasure
    @Test
    fun `an erased subscription is in no scan, and recording for it brings nothing back`() = runTest {
        erasures().forEach { (theirs, erase) ->
            val storage = openStorage()
            val subscriptions = storage.subscriptions
            theirs.forEach { it.store(storage) }
            val due = subscriptions.subscriptionsDue(KIND, T2, limit = MAX_PAGE_LIMIT).getOrThrow()

            assertTrue(erase(storage).isSuccess)

            assertEquals(2, due.size)
            due.map { it.key }.forEach { key ->
                listOf(
                    subscriptions.recordSuccess(key, T2, T2, "cursor"),
                    subscriptions.recordFailure(key, T2, T2, "error", pauseAfter = 1),
                    subscriptions.read(key),
                ).forEach { assertNotFound(DataSetName.Subscriptions, it) }
            }
            assertEquals(Result.success(emptyList()), subscriptions.subscriptionsDue(KIND, T2, limit = 1))
            assertEquals(Result.success(emptyList()), subscriptions.subscriptionsOf(GUILD, limit = 1))
        }
    }

    @Test
    fun `what is stored after an erasure is there`() = runTest {
        erasures().forEach { (theirs, erase) ->
            val storage = openStorage()
            theirs.forEach { it.store(storage) }
            assertTrue(erase(storage).isSuccess)

            theirs.forEach { it.store(storage) }

            assertEquals(theirs, theirs.filter { it.isIn(storage) })
        }
    }
    //endregion

    //region one step for every other call
    @Test
    fun `readers find all of the data or none of it while it is erased`() = runTest {
        withContext(Dispatchers.Default) {
            erasures().forEach { (theirs, erase) ->
                val storage = openStorage()
                repeat(ROUNDS) { round ->
                    theirs.forEach { it.store(storage) }
                    val erasing = async { erase(storage).getOrThrow() }

                    List(AT_ONCE) { async { storage.findWhile(erasing, theirs) } }.awaitAll().forEach { found ->
                        assertEquals(found.sortedDescending(), found, "round $round")
                        assertEquals(false, found.last(), "round $round")
                    }
                }
            }
        }
    }

    @Test
    fun `of erasures at once, one removes all of the data and the others find nothing`() = runTest {
        withContext(Dispatchers.Default) {
            erasures().forEach { (theirs, erase) ->
                val storage = openStorage()
                repeat(ROUNDS) { round ->
                    theirs.forEach { it.store(storage) }
                    val removed = List(AT_ONCE) { async { erase(storage).getOrThrow().counts.values.sum() } }.awaitAll()

                    assertEquals(listOf(theirs.size), removed.filter { it != 0 }, "round $round")
                }
            }
        }
    }
    //endregion

    //region cancellation
    @Test
    fun `a cancelled caller erases nothing`() = runTest {
        val storage = openStorage()
        val everything = ofPerson(ALICE) + ofGuild(GUILD)
        everything.forEach { it.store(storage) }

        assertCancelled { storage.eraser.eraseUser(ALICE) }
        assertCancelled { storage.eraser.eraseGuild(GUILD) }

        assertEquals(everything, everything.filter { it.isIn(storage) })
    }
    //endregion

    // One thing a storage keeps, and the guild it belongs to if it belongs to one.
    private class Stored(
        private val name: String,
        val guild: GuildId?,
        private val put: suspend StorageUnderTest.() -> Result<*>,
        private val isThere: suspend StorageUnderTest.() -> Boolean,
    ) {
        suspend fun store(storage: StorageUnderTest) {
            assertTrue(storage.put().isSuccess, name)
        }

        // Whether it is there just as it was stored.
        suspend fun isIn(storage: StorageUnderTest): Boolean = storage.isThere()

        override fun toString(): String = name
    }

    // Whether each of [things] was there, in the order in which one reader looked: round and round while [erasing]
    // runs, and once more after it. Whatever order a store erases in, a reader that looks between two steps of it comes
    // upon something that is there after something that is gone.
    private suspend fun StorageUnderTest.findWhile(erasing: Job, things: List<Stored>): List<Boolean> = buildList {
        while (erasing.isActive) {
            things.forEach { add(it.isIn(this@findWhile)) }
            // Leaves the thread to the erasure: a dispatcher may have no more threads than there are readers.
            yield()
        }
        things.forEach { add(it.isIn(this@findWhile)) }
    }

    private companion object {
        // A person and a guild of the same number, so that a store which takes one for the other removes too much.
        val ALICE = UserId(1)
        val BOB = UserId(2)
        val GUILD = GuildId(1)
        val ELSEWHERE = GuildId(2)

        val KIND = SubscriptionKind("dota2.matches")
        val REPUTATION = PluginId("reputation")
        val BIRTHDAYS = PluginId("birthdays")
        val WEATHER = PluginId("weather")

        val T1 = Instant.parse("2026-12-24T10:00:00.123Z")
        val T2 = T1 + 1.hours

        // How often one storage is filled and erased.
        const val ROUNDS = 200

        // How many callers read, or erase, at once.
        const val AT_ONCE = 4

        // What [ofPerson] stores for one person.
        val PERSON_REPORT = ErasureReport(
            mapOf(
                DataSetName.AccountLinks to 2,
                DataSetName.Subscriptions to 3,
                DataSetName.ofPlugin(REPUTATION) to 3,
                DataSetName.ofPlugin(BIRTHDAYS) to 1,
            ),
        )

        // What [ofPerson] stores in one guild for two people, and [ofGuild] for the guild itself.
        val GUILD_REPORT = ErasureReport(
            mapOf(
                DataSetName.GuildSettings to 2,
                DataSetName.Subscriptions to 5,
                DataSetName.ofPlugin(REPUTATION) to 3,
            ),
        )
        val NOTHING_OF_PERSON = ErasureReport(mapOf(DataSetName.AccountLinks to 0, DataSetName.Subscriptions to 0))
        val NOTHING_OF_GUILD = ErasureReport(mapOf(DataSetName.GuildSettings to 0, DataSetName.Subscriptions to 0))

        // The data of a person: under their id alone, and in both guilds.
        fun ofPerson(user: UserId): List<Stored> = listOf(
            link(user, "dota2"),
            link(user, "lol"),
            subscription(GUILD, SubscriptionSubject.User(user), "of ${user.value}"),
            subscription(GUILD, SubscriptionSubject.User(user), "paused, of ${user.value}", paused = true),
            subscription(ELSEWHERE, SubscriptionSubject.User(user), "of ${user.value}"),
            entry(REPUTATION, KvOwner.User(user)),
            entry(REPUTATION, KvOwner.Member(GUILD, user)),
            entry(REPUTATION, KvOwner.Member(ELSEWHERE, user)),
            entry(BIRTHDAYS, KvOwner.User(user)),
        )

        // The data of a guild that is about no person. The texts hold [ALICE]'s number, which no erasure reads.
        fun ofGuild(guild: GuildId): List<Stored> = listOf(
            setting(guild, "language"),
            setting(guild, "timezone"),
            subscription(guild, SubscriptionSubject.Nobody, "1"),
            entry(REPUTATION, KvOwner.Guild(guild)),
        )

        // The data of no person and no guild, with the same number in its texts.
        fun ofNobody(): List<Stored> = listOf(entry(WEATHER, KvOwner.Global), job())

        // Each erasure with data that it removes, two subscriptions that are not paused among them.
        fun erasures(): List<Pair<List<Stored>, suspend (StorageUnderTest) -> Result<ErasureReport>>> = listOf(
            ofPerson(ALICE) to { it.eraser.eraseUser(ALICE) },
            (ofPerson(ALICE) + ofGuild(GUILD)).filter { it.guild == GUILD } to { it.eraser.eraseGuild(GUILD) },
        )

        fun link(user: UserId, game: String): Stored {
            val link = AccountLink(user, GameId(game), AccountKind("steam"), "account")

            return Stored("$link", null, { links.link(link) }) {
                links.read(link.user, link.game) == Result.success(link)
            }
        }

        fun setting(guild: GuildId, name: String): Stored {
            val key = SettingKey(name)

            return Stored("$guild $name", guild, { settings.set(guild, key, "1") }) {
                settings.read(guild, key) == Result.success("1")
            }
        }

        fun job(): Stored {
            val job = JobId("daily")

            return Stored("$job", null, { jobs.recordSuccess(job, T1, T2, "1") }) {
                jobs.read(job).getOrThrow().cursor == "1"
            }
        }

        fun entry(plugin: PluginId, owner: KvOwner): Stored {
            val key = KvKey(plugin, owner, "1")
            val guild = when (owner) {
                is KvOwner.Guild -> owner.guild
                is KvOwner.Member -> owner.guild
                is KvOwner.User, KvOwner.Global -> null
            }

            return Stored("$key", guild, { entries.put(key, "value") }) { entries.read(key) == Result.success("value") }
        }

        fun subscription(
            guild: GuildId,
            subject: SubscriptionSubject,
            target: String,
            paused: Boolean = false,
        ): Stored {
            val key = SubscriptionKey(guild, ChannelId(1), KIND, target)
            val health = SubscriptionHealth(RecordedTime.NotYet, RecordedTime.NotYet, T1, 0, "", paused)
            val row = Subscription(key, subject, "cursor", health)
            val put: suspend StorageUnderTest.() -> Result<*> = {
                val added = subscriptions.subscribe(key, subject, T1, "cursor")

                if (paused) subscriptions.pause(key, "") else added
            }

            return Stored("$key", guild, put) { subscriptions.read(key) == Result.success(row) }
        }
    }
}
