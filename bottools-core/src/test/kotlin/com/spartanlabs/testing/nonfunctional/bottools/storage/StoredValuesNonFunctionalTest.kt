package com.spartanlabs.testing.nonfunctional.bottools.storage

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
import com.spartanlabs.bottools.storage.GuildSetting
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.JobState
import com.spartanlabs.bottools.storage.KvEntry
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.RecordedTime
import com.spartanlabs.bottools.storage.Subscription
import com.spartanlabs.bottools.storage.SubscriptionHealth
import com.spartanlabs.bottools.storage.SubscriptionKey
import com.spartanlabs.bottools.storage.SubscriptionSubject
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Non-functional tests - the privacy of the stored texts: no value prints the text it carries, and neither the refusal
 * of a text nor a miss holds the text it is about.
 */
class StoredValuesNonFunctionalTest {

    private val plugin = PluginId("trivia")
    private val time = Instant.fromEpochMilliseconds(0)

    @Test
    fun `no value prints a stored text`() = runTest {
        val key = KvKey(plugin, KvOwner.Global, SECRET)
        val storage = InMemoryStorage()
        val secret = news(SECRET)
        assertTrue(storage.subscribe(secret, SubscriptionSubject.Nobody, time, SECRET).isSuccess)
        storage.pause(secret, SECRET).getOrThrow()
        // Holds the sentinel as its target, its cursor and the reason of its pause, which is its last error.
        val paused = storage.read(secret).getOrThrow()

        listOf(
            link(SECRET),
            GuildSetting(GuildId(1), SettingKey("a"), SECRET),
            state(SECRET),
            key,
            KvEntry(key, SECRET),
            secret,
            paused,
            paused.health,
            paused.duePosition,
        ).forEach { assertHoldsNoSecret(it.toString()) }
    }

    @Test
    fun `no refusal and no miss holds the text it is about`() = runTest {
        val broken = "$SECRET\u0000"
        val tooLong = SECRET.repeat(100)
        val storage = InMemoryStorage()
        val refused = listOf<() -> Any>(
            { link(broken) },
            { link(tooLong) },
            { GuildSetting(GuildId(1), SettingKey("a"), broken) },
            { state(broken) },
            { KvKey(plugin, KvOwner.Global, broken) },
            { KvKey(plugin, KvOwner.Global, tooLong) },
            { KvEntry(KvKey(plugin, KvOwner.Global, "a"), broken) },
            { news(broken) },
            // Past the bound of a target, which the shorter text above is not.
            { news(SECRET.repeat(200)) },
            { Subscription(news("a"), SubscriptionSubject.Nobody, broken, health("")) },
            { health(broken) },
        )
        val refusedCalls = listOf<suspend () -> Any>(
            { storage.subscribe(news("a"), SubscriptionSubject.Nobody, time, broken) },
            { storage.recordSuccess(news("a"), time, time, broken) },
            { storage.recordFailure(news("a"), time, time, broken, 1) },
            { storage.pause(news("a"), broken) },
        )
        val misses = listOf<suspend () -> Result<*>>(
            { storage.read(KvKey(plugin, KvOwner.Global, SECRET)) },
            { storage.read(news(SECRET)) },
            { storage.recordSuccess(news(SECRET), time, time, SECRET) },
            { storage.recordFailure(news(SECRET), time, time, SECRET, 1) },
            { storage.pause(news(SECRET), SECRET) },
            { storage.resume(news(SECRET), time) },
        )

        refused.forEach { build ->
            val thrown = assertFailsWith<IllegalArgumentException> { build() }

            assertHoldsNoSecret(thrown.toString())
        }

        refusedCalls.forEach { call ->
            val thrown = assertFailsWith<IllegalArgumentException> { call() }

            assertHoldsNoSecret(thrown.toString())
        }

        misses.forEach { call -> assertHoldsNoSecret(assertNotNull(call().exceptionOrNull()).toString()) }
    }

    private fun assertHoldsNoSecret(shown: String) = assertFalse(SECRET in shown, shown)

    private fun link(account: String): AccountLink =
        AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), account)

    private fun state(cursor: String): JobState =
        JobState(JobId("a"), RecordedTime.NotYet, RecordedTime.NotYet, RecordedTime.NotYet, 0, cursor)

    private fun news(target: String): SubscriptionKey =
        SubscriptionKey(GuildId(1), ChannelId(1), SubscriptionKind("news"), target)

    private fun health(error: String): SubscriptionHealth =
        SubscriptionHealth(RecordedTime.NotYet, RecordedTime.NotYet, time, 0, error, paused = false)
}

private const val SECRET = "sentinel-Zx9"
