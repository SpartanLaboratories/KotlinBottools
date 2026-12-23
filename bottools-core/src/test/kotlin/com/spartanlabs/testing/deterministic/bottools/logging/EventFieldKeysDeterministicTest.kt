package com.spartanlabs.testing.deterministic.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.logging.EventFields
import com.spartanlabs.bottools.logging.EventName
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/**
 * Deterministic tests - the key rule of [EventFields]: a table of keys, each accepted or refused beside the keys the
 * event already has, a duration's key checked with its `_ms`, and the library's own keys, which stand together and take
 * no name a log format uses for the record itself.
 */
@OptIn(ExperimentalBotToolsApi::class)
class EventFieldKeysDeterministicTest {

    //region The key table
    private val rows = listOf(
        accepted(emptyList(), "poll.votes", "a", "a_b.c_2", "a".repeat(64)),
        accepted(emptyList(), "events", "event.id", "message_id", "messages"),
        accepted(listOf("user.id"), "user.name", "user_id"),
        accepted(listOf("poll.id"), "poll.option.id"),
        notValid("", "Poll", "poll votes", "poll-votes", "poll.", ".poll", "poll..id", "poll__id", "1poll"),
        // "\u00E9" is an e with an acute accent.
        notValid("a".repeat(65), "poll.\u00E9"),
        clashing(emptyList(), "message", "event.name", "message.length", "event", "event.name.first"),
        clashing(listOf("poll.votes"), "poll.votes"),
        clashing(listOf("poll.id"), "poll"),
        clashing(listOf("poll"), "poll.id"),
        clashing(listOf("poll.option"), "poll.option.id"),
        clashing(listOf("a.b.c"), "a.b"),
    ).flatten()

    @Test
    fun `a key is accepted or refused beside the keys the record has`() {
        rows.forEach { row ->
            val fields = EventFields().apply { row.taken.forEach { count(it, 1) } }

            fields.count(row.key, 2)
            assertOutcome(fields, row)
        }
    }

    private fun assertOutcome(fields: EventFields, row: KeyRow) {
        val taken = row.taken.map { it to 1L }

        if (row.reason == null) {
            assertEquals<List<Pair<String, Any>>>(taken + (row.key to 2L), fields.entries.toList(), "$row")
            assertEquals(emptyList(), fields.mistakes, "$row")
        } else {
            assertEquals<List<Pair<String, Any>>>(taken, fields.entries.toList(), "$row")
            assertEquals(1, fields.mistakes.size, "$row")
            assertTrue(fields.mistakes.single().startsWith("field ${taken.size + 1}, whose ${row.reason}"), "$row")
        }
    }
    //endregion

    @Test
    fun `a duration's key is checked as it is written`() {
        val longest = EventFields().apply { duration("a".repeat(61), 1.seconds) }
        assertEquals(listOf("a".repeat(61) + "_ms"), longest.entries.keys.toList())
        assertEquals(emptyList(), longest.mistakes)

        val tooLong = EventFields().apply { duration("a".repeat(62), 1.seconds) }
        assertEquals(emptyMap(), tooLong.entries)
        assertTrue(tooLong.mistakes.single().startsWith("field 1, whose $NOT_VALID"))

        val clashing = EventFields().apply {
            count("wait_ms", 1)
            // Its key becomes `wait_ms`, which the count has taken.
            duration("wait", 1.seconds)
        }
        assertEquals<Map<String, Any>>(mapOf("wait_ms" to 1L), clashing.entries)
        assertTrue(clashing.mistakes.single().startsWith("field 2, whose $CLASH"))
    }

    @Test
    fun `the library's own keys stand together and take no name a log format uses`() {
        val fields = EventFields().apply {
            guild(GuildId(1))
            user(UserId(2))
            channel(ChannelId(3))
            role(RoleId(4))
            message(MessageId(5))
            plugin(PluginId("reminders"))
            job(JobId("reminders.sweep"))
        }
        val keys = fields.entries.keys.toList()

        assertEquals(emptyList(), fields.mistakes)
        assertEquals(
            listOf("guild.id", "user.id", "channel.id", "role.id", "message_id", "plugin.id", "job.id"),
            keys,
        )
        (keys + EventName.KEY).forEach { assertFalse(it in BARE_NAMES, it) }
        // EventName.KEY is left out here: it is the record's own key, and the only one that starts with `event`.
        keys.forEach { assertFalse(it.substringBefore('.') in FIRST_SEGMENTS, it) }
    }

    //region Rows
    // One key added beside the keys [taken]; [reason] opens the reason it is refused for, or is null if it is accepted.
    private class KeyRow(val taken: List<String>, val key: String, val reason: String?) {
        override fun toString(): String = "'$key' beside $taken"
    }

    private fun accepted(taken: List<String>, vararg keys: String): List<KeyRow> = keys.map { KeyRow(taken, it, null) }

    private fun notValid(vararg keys: String): List<KeyRow> = keys.map { KeyRow(emptyList(), it, NOT_VALID) }

    private fun clashing(taken: List<String>, vararg keys: String): List<KeyRow> = keys.map { KeyRow(taken, it, CLASH) }
    //endregion

    //region Constants
    private companion object {
        // How each of the two reasons opens.
        const val NOT_VALID: String = "key is not valid: expected "
        const val CLASH: String = "key equals another key of the event"

        // The first segments log formats use for the record itself.
        val FIRST_SEGMENTS: Set<String> =
            setOf("message", "log", "error", "process", "service", "event", "tags", "ecs")

        // The whole keys a log format or store reads as its own.
        val BARE_NAMES: Set<String> = setOf(
            "msg", "level", "severity", "status", "time", "timestamp", "date", "host", "hostname", "source", "trace_id",
            "span_id", "logger_name", "thread_name", "level_value", "stack_trace", "id", "duration",
        )
    }
    //endregion
}
