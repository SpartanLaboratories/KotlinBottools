package com.spartanlabs.testing.component.bottools.storage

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
import com.spartanlabs.bottools.storage.JobState
import com.spartanlabs.bottools.storage.KvEntry
import com.spartanlabs.bottools.storage.KvKey
import com.spartanlabs.bottools.storage.KvOwner
import com.spartanlabs.bottools.storage.RecordedTime
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.nanoseconds
import kotlin.time.Instant
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotEquals
//endregion

/**
 * Component tests - the values a store takes and returns, in isolation: [AccountLink], [GuildSetting], [JobState],
 * [KvKey], [KvEntry], [KvOwner] and [RecordedTime] are equal by every property and print every property but a stored
 * text, each refuses a text or a count it may not hold, and a recorded time holds whole milliseconds.
 */
class StoredValuesTest {

    private val time = Instant.fromEpochMilliseconds(1_000)
    private val at = RecordedTime.At(time)

    // Each list builds the values of one type, every one of them different from the others of its list.
    private val families: List<List<() -> Any>> = listOf(
        listOf(
            { link() },
            { link(user = 2) },
            { link(game = "league") },
            { link(kind = "epic") },
            { link(account = "other") },
        ),
        listOf(
            { GuildSetting(GuildId(1), SettingKey("a"), "") },
            { GuildSetting(GuildId(2), SettingKey("a"), "") },
            { GuildSetting(GuildId(1), SettingKey("b"), "") },
            { GuildSetting(GuildId(1), SettingKey("a"), "value") },
        ),
        listOf(
            { state() },
            {
                JobState(JobId("other"), RecordedTime.NotYet, RecordedTime.NotYet, RecordedTime.NotYet, 0, "")
            },
            { state(nextDueAt = at) },
            { state(lastStartedAt = at) },
            { state(lastSucceededAt = at) },
            { state(consecutiveFailures = 1) },
            { state(cursor = "cursor") },
        ),
        listOf(
            { KvKey(PluginId("a"), KvOwner.Global, "text") },
            { KvKey(PluginId("b"), KvOwner.Global, "text") },
            { KvKey(PluginId("a"), KvOwner.User(UserId(1)), "text") },
            { KvKey(PluginId("a"), KvOwner.Global, "other") },
        ),
        listOf(
            { KvEntry(KvKey(PluginId("a"), KvOwner.Global, "text"), "") },
            { KvEntry(KvKey(PluginId("a"), KvOwner.Global, "other"), "") },
            { KvEntry(KvKey(PluginId("a"), KvOwner.Global, "text"), "value") },
        ),
        listOf(
            { KvOwner.Global },
            { KvOwner.Guild(GuildId(1)) },
            { KvOwner.Guild(GuildId(2)) },
            { KvOwner.User(UserId(1)) },
            { KvOwner.User(UserId(2)) },
            { KvOwner.Member(GuildId(1), UserId(1)) },
            { KvOwner.Member(GuildId(2), UserId(1)) },
            { KvOwner.Member(GuildId(1), UserId(2)) },
        ),
        listOf(
            { RecordedTime.NotYet },
            { at },
            { RecordedTime.At(Instant.fromEpochMilliseconds(1_001)) },
        ),
    )

    //region Equality and printed form
    @Test
    fun `two values are equal, with one hash, when every property is`() {
        families.forEach { family ->
            family.forEachIndexed { index, build ->
                val value = build()

                assertEquals(value, build())
                assertEquals(value.hashCode(), build().hashCode(), value.toString())
                family.filterIndexed { other, _ -> other != index }.forEach { assertNotEquals(value, it()) }
            }
        }
    }

    @Test
    fun `a value prints its type and every property but a stored text`() {
        val key = KvKey(PluginId("a"), KvOwner.Global, "text")
        val state = state(nextDueAt = at, consecutiveFailures = 2, cursor = "cursor")
        val texts = listOf(
            link() to "AccountLink(user=1, game=dota2, kind=steam)",
            GuildSetting(GuildId(1), SettingKey("a"), "value") to "GuildSetting(guild=1, key=a)",
            state to "JobState(job=job, nextDueAt=At(time=1970-01-01T00:00:01Z), lastStartedAt=NotYet, " +
                "lastSucceededAt=NotYet, consecutiveFailures=2)",
            key to "KvKey(plugin=a, owner=Global)",
            KvEntry(key, "value") to "KvEntry(key=KvKey(plugin=a, owner=Global))",
            KvOwner.Guild(GuildId(1)) to "Guild(guild=1)",
            KvOwner.User(UserId(2)) to "User(user=2)",
            KvOwner.Member(GuildId(1), UserId(2)) to "Member(guild=1, user=2)",
            at to "At(time=1970-01-01T00:00:01Z)",
        )

        texts.forEach { (value, text) -> assertEquals(text, value.toString()) }
    }
    //endregion

    //region What a value refuses
    @Test
    fun `a text that no store may hold is refused by the value that would carry it`() {
        listOf("\u0000", "\uD83D").forEach { text ->
            assertFailsWith<IllegalArgumentException> { link(account = text) }
            assertFailsWith<IllegalArgumentException> { GuildSetting(GuildId(1), SettingKey("a"), text) }
            assertFailsWith<IllegalArgumentException> { state(cursor = text) }
            assertFailsWith<IllegalArgumentException> { KvKey(PluginId("a"), KvOwner.Global, text) }
            assertFailsWith<IllegalArgumentException> {
                KvEntry(KvKey(PluginId("a"), KvOwner.Global, "text"), text)
            }
        }
    }

    @Test
    fun `an account and a key's text have 1 to 256 characters`() {
        val longest = "a".repeat(256)

        listOf("", "a".repeat(257)).forEach { text ->
            assertFailsWith<IllegalArgumentException> { link(account = text) }
            assertFailsWith<IllegalArgumentException> { KvKey(PluginId("a"), KvOwner.Global, text) }
        }
        assertEquals(256, link(account = longest).account.length)
        assertEquals(256, KvKey(PluginId("a"), KvOwner.Global, longest).text.length)
    }

    @Test
    fun `a job's failures are never fewer than none`() {
        assertFailsWith<IllegalArgumentException> { state(consecutiveFailures = -1) }
    }
    //endregion

    //region Recorded times
    @Test
    fun `a recorded time holds whole milliseconds`() {
        assertEquals(time, RecordedTime.At(time + 999_999.nanoseconds).time)
        assertEquals(at, RecordedTime.At(time + 1.nanoseconds))
    }

    @Test
    fun `a time beyond what a Long of milliseconds holds is kept as the nearest one it does`() {
        val latest = RecordedTime.At(Instant.fromEpochSeconds(Long.MAX_VALUE)).time
        val earliest = RecordedTime.At(Instant.fromEpochSeconds(Long.MIN_VALUE)).time

        assertEquals(Long.MAX_VALUE, latest.toEpochMilliseconds())
        assertEquals(Long.MIN_VALUE, earliest.toEpochMilliseconds())
    }
    //endregion

    //region Builders
    private fun link(
        user: Long = 1,
        game: String = "dota2",
        kind: String = "steam",
        account: String = "account",
    ): AccountLink = AccountLink(UserId(user), GameId(game), AccountKind(kind), account)

    private fun state(
        nextDueAt: RecordedTime = RecordedTime.NotYet,
        lastStartedAt: RecordedTime = RecordedTime.NotYet,
        lastSucceededAt: RecordedTime = RecordedTime.NotYet,
        consecutiveFailures: Int = 0,
        cursor: String = "",
    ): JobState = JobState(JobId("job"), nextDueAt, lastStartedAt, lastSucceededAt, consecutiveFailures, cursor)
    //endregion
}
