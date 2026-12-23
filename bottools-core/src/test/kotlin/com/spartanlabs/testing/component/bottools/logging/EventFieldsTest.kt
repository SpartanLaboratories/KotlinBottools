package com.spartanlabs.testing.component.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.NameSyntax
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.logging.EventFields
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.microseconds
import kotlin.time.Duration.Companion.milliseconds
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Component tests - [EventFields]: the key and the value each function records, in the order of the calls, the key a
 * call gives in place of a default, and a field with a wrong key left out with its position and its reason.
 */
@OptIn(ExperimentalBotToolsApi::class)
class EventFieldsTest {

    @Test
    fun `every id function writes its default key and the id's text`() {
        val fields = EventFields().apply {
            guild(GuildId(42))
            user(UserId(-1L))
            channel(ChannelId(3))
            role(RoleId(4))
            message(MessageId(5))
            plugin(PluginId("reminders"))
            job(JobId("reminders.sweep"))
        }

        assertEquals(
            listOf<Pair<String, Any>>(
                "guild.id" to "42",
                "user.id" to "18446744073709551615",
                "channel.id" to "3",
                "role.id" to "4",
                "message_id" to "5",
                "plugin.id" to "reminders",
                "job.id" to "reminders.sweep",
            ),
            fields.entries.toList(),
        )
        assertEquals(emptyList(), fields.mistakes)
    }

    @Test
    fun `every id function takes a key in place of its default`() {
        val fields = EventFields().apply {
            guild(GuildId(42), "guild.source.id")
            user(UserId(2), "user.target.id")
            channel(ChannelId(3), "channel.target.id")
            role(RoleId(4), "role.target.id")
            message(MessageId(5), "reply_id")
            plugin(PluginId("reminders"), "plugin.other.id")
            job(JobId("reminders.sweep"), "job.other.id")
        }

        assertEquals(
            listOf(
                "guild.source.id",
                "user.target.id",
                "channel.target.id",
                "role.target.id",
                "reply_id",
                "plugin.other.id",
                "job.other.id",
            ),
            fields.entries.keys.toList(),
        )
        assertEquals(emptyList(), fields.mistakes)
    }

    @Test
    fun `counts are longs and a flag is a boolean`() {
        val fields = EventFields().apply {
            count("attempts", 3)
            count("rows", 5_000_000_000L)
            flag("dry_run", true)
        }

        assertEquals(
            listOf<Pair<String, Any>>("attempts" to 3L, "rows" to 5_000_000_000L, "dry_run" to true),
            fields.entries.toList(),
        )
    }

    @Test
    fun `a duration is whole milliseconds under a key that ends in _ms once`() {
        val fields = EventFields().apply {
            duration("elapsed", 1500.microseconds)
            duration("wait_ms", 2.seconds)
            duration("retry.after", 3.seconds)
            duration("forever", Duration.INFINITE)
        }

        assertEquals(
            listOf<Pair<String, Any>>(
                "elapsed_ms" to 1L,
                "wait_ms" to 2000L,
                "retry.after_ms" to 3000L,
                "forever_ms" to Long.MAX_VALUE,
            ),
            fields.entries.toList(),
        )
    }

    @Test
    fun `a text field holds the treated text within its limit`() {
        val fields = EventFields().apply {
            // The line feed's escape is two characters and would leave no room for the mark, so the cut drops it whole.
            text("reason", "a\nb", 3)
            text("cut", "a".repeat(513))
            text("whole", "a".repeat(512))
        }

        // The mark of a cut text is a backslash and U+2026, the ellipsis.
        assertEquals(
            listOf<Pair<String, Any>>(
                "reason" to "a\\\u2026",
                "cut" to "a".repeat(510) + "\\\u2026",
                "whole" to "a".repeat(512),
            ),
            fields.entries.toList(),
        )
    }

    @Test
    fun `a wrong key leaves its field out and says which field and why`() {
        val fields = EventFields().apply {
            text("SECRET Key", "v")
            count("attempts", 1)
            count("attempts", 2)
            text("event.name", "forged")
            text("message.length", "x")
            text("event", "x")
            user(UserId(1))
            text("user", "x")
            text("user.id.kind", "x")
            text("user.name", "fine")
            text("message", "x")
            count("a".repeat(65), 1)
            duration("", 1.milliseconds)
        }
        val notValid = "key is not valid: expected ${NameSyntax.expected(64)}"
        val clash = "key equals another key of the event, or one is the start of the other up to a dot"

        assertEquals(
            listOf<Pair<String, Any>>("attempts" to 1L, "user.id" to "1", "user.name" to "fine"),
            fields.entries.toList(),
        )
        assertEquals(
            listOf(
                "field 1, whose $notValid",
                "field 3, whose $clash",
                "field 4, whose $clash",
                "field 5, whose $clash",
                "field 6, whose $clash",
                "field 8, whose $clash",
                "field 9, whose $clash",
                "field 11, whose $clash",
                "field 12, whose $notValid",
                "field 13, whose $notValid",
            ),
            fields.mistakes,
        )
    }
}
