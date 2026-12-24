package com.spartanlabs.testing.nonfunctional.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.AccountKind
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.storage.AccountLink
import com.spartanlabs.bottools.storage.GuildSetting
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.JobState
import com.spartanlabs.bottools.storage.KvEntry
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.RecordedTime
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.test.runTest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
//endregion

/**
 * Non-functional tests - the privacy of the stored texts: no value prints the text it carries, and neither the refusal
 * of a text nor a miss holds the text it is about.
 */
class StoredValuesNonFunctionalTest {

    private val plugin = PluginId("trivia")

    @Test
    fun `no value prints a stored text`() {
        val key = KvKey(plugin, KvOwner.Global, SECRET)

        listOf(
            link(SECRET),
            GuildSetting(GuildId(1), SettingKey("a"), SECRET),
            state(SECRET),
            key,
            KvEntry(key, SECRET),
        ).forEach { assertHoldsNoSecret(it.toString()) }
    }

    @Test
    fun `no refusal and no miss holds the text it is about`() = runTest {
        val broken = "$SECRET\u0000"
        val tooLong = SECRET.repeat(100)
        val refused = listOf<() -> Any>(
            { link(broken) },
            { link(tooLong) },
            { GuildSetting(GuildId(1), SettingKey("a"), broken) },
            { state(broken) },
            { KvKey(plugin, KvOwner.Global, broken) },
            { KvKey(plugin, KvOwner.Global, tooLong) },
            { KvEntry(KvKey(plugin, KvOwner.Global, "a"), broken) },
        )

        refused.forEach { build ->
            val thrown = assertFailsWith<IllegalArgumentException> { build() }

            assertHoldsNoSecret(thrown.toString())
        }

        val miss = InMemoryStorage().read(KvKey(plugin, KvOwner.Global, SECRET)).exceptionOrNull()
        assertHoldsNoSecret(assertNotNull(miss).toString())
    }

    private fun assertHoldsNoSecret(shown: String) = assertFalse(SECRET in shown, shown)

    private fun link(account: String): AccountLink =
        AccountLink(UserId(1), GameId("dota2"), AccountKind("steam"), account)

    private fun state(cursor: String): JobState =
        JobState(JobId("a"), RecordedTime.NotYet, RecordedTime.NotYet, RecordedTime.NotYet, 0, cursor)
}

private const val SECRET = "sentinel-Zx9"
