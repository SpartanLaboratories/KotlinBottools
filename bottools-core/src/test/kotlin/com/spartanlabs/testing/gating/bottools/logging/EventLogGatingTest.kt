package com.spartanlabs.testing.gating.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.logging.EventCatalogue
import com.spartanlabs.bottools.logging.EventLog
import com.spartanlabs.bottools.logging.EventName
import com.spartanlabs.testing.support.bottools.logging.captureEvents
import com.spartanlabs.testing.support.bottools.logging.fields
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
//endregion

@OptIn(ExperimentalBotToolsApi::class)
private val events = EventLog {}

/**
 * Gating tests - the smoke cases of [EventLog]: an event of a catalogue is logged with its name and one field, each
 * function logs at its own level and a level that is off logs nothing, typed fields are recorded beside a clashing key
 * that is left out, and an event whose block adds an unsafe text and a wrong key and then throws is logged all the
 * same, with each mistake reported. The component tests hold the rest of its behaviour.
 */
@OptIn(ExperimentalBotToolsApi::class)
class EventLogGatingTest {

    @Test
    fun `an event of a catalogue is logged with its name and one field`() {
        val record = captureEvents { events.info(SmokeEvents.STARTED, "Started") { count("attempts", 1) } }.single()

        assertEquals(Level.INFO, record.level)
        assertEquals("Started", record.formattedMessage)
        assertEquals(listOf("event.name" to "smoke.started", "attempts" to 1L), record.fields)
    }

    @Test
    fun `each function logs at its own level and a level that is off logs nothing`() {
        var ran = false

        val records = captureEvents(Level.INFO) {
            events.debug(SmokeEvents.STARTED, "Started") { ran = true }
            events.info(SmokeEvents.STARTED, "Started")
            events.warn(SmokeEvents.STARTED, "Started")
            events.error(SmokeEvents.STARTED, "Started")
        }

        assertEquals(listOf(Level.INFO, Level.WARN, Level.ERROR), records.map { it.level })
        assertFalse(ran)
    }

    @Test
    fun `typed fields are recorded and a clashing key is left out and reported`() {
        val records = captureEvents {
            events.info(SmokeEvents.STARTED, "Started") {
                guild(GuildId(42))
                flag("dry_run", true)
                duration("elapsed", 2.seconds)
                count("guild", 1)
            }
        }

        assertEquals(listOf(Level.INFO, Level.WARN), records.map { it.level })
        assertEquals(
            listOf("event.name" to "smoke.started", "guild.id" to "42", "dry_run" to true, "elapsed_ms" to 2000L),
            records[0].fields,
        )
        assertEquals(
            "The event smoke.started was logged without field 4, whose key equals another key of the event, " +
                "or one is the start of the other up to a dot",
            records[1].formattedMessage,
        )
    }

    @Test
    fun `an event is logged with its text made safe although a key is wrong and the block throws`() {
        val records = captureEvents {
            events.info(SmokeEvents.STARTED, "Started") {
                text("reason", "a\nb")
                count("Wrong Key", 1)
                error("block failed")
            }
        }

        assertEquals(listOf(Level.INFO, Level.WARN, Level.WARN), records.map { it.level })
        assertEquals(listOf("event.name" to "smoke.started", "reason" to """a\nb"""), records[0].fields)
        assertEquals(
            "The event smoke.started was logged without field 2, whose key is not valid: expected one or more " +
                "dot-separated segments of lowercase letters and digits, each starting with a letter, with single " +
                "underscores allowed inside a segment, at most 64 characters in all",
            records[1].formattedMessage,
        )
        assertEquals("The event smoke.started was logged with only a part of its fields", records[2].formattedMessage)
        assertEquals("block failed", records[2].throwableProxy.message)
    }

    private object SmokeEvents : EventCatalogue() {
        val STARTED: EventName = event("smoke.started")
    }
}
