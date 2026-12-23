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
import com.spartanlabs.bottools.logging.EventLog
import com.spartanlabs.bottools.logging.EventName
import com.spartanlabs.testing.support.bottools.logging.captureEvents
import com.spartanlabs.testing.support.bottools.logging.fields
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.microseconds
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
import ch.qos.logback.classic.Logger
import ch.qos.logback.classic.spi.ILoggingEvent
import ch.qos.logback.classic.spi.ThrowableProxy
import ch.qos.logback.classic.turbo.TurboFilter
import ch.qos.logback.core.Appender
import ch.qos.logback.core.read.ListAppender
import ch.qos.logback.core.spi.FilterReply
import org.slf4j.LoggerFactory
import org.slf4j.Marker
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
//endregion

@OptIn(ExperimentalBotToolsApi::class)
private val events = EventLog {}

@OptIn(ExperimentalBotToolsApi::class)
private val PROBE = EventName("probe.happened")

/**
 * Component tests - [EventLog]: the level, the logger, the message, the cause and the fields of each record, the block
 * that runs only for a level that is on, and what is reported when a field, the block or the logging backend fails,
 * with the call returning each time but for an [Error] of the block, which reaches the caller.
 */
@OptIn(ExperimentalBotToolsApi::class)
class EventLogTest {

    //region The record
    @Test
    fun `each function logs one record at its level under the name of this file`() {
        val records = captureEvents {
            events.debug(PROBE, "Something happened")
            events.info(PROBE, "Something happened")
            events.warn(PROBE, "Something happened")
            events.error(PROBE, "Something happened")
        }

        assertEquals(listOf(Level.DEBUG, Level.INFO, Level.WARN, Level.ERROR), records.map { it.level })
        records.forEach { record ->
            assertEquals(listOf<Pair<String, Any?>>("event.name" to "probe.happened"), record.fields)
            assertEquals("com.spartanlabs.testing.component.bottools.logging.EventLogTest", record.loggerName)
        }
    }

    @Test
    fun `each function hands on its own message, cause and field`() {
        val causes = List(4) { IllegalStateException("cause $it") }

        val records = captureEvents {
            events.debug(PROBE, "A debug message", causes[0]) { count("attempts", 1) }
            events.info(PROBE, "An info message", causes[1]) { count("attempts", 2) }
            events.warn(PROBE, "A warn message", causes[2]) { count("attempts", 3) }
            events.error(PROBE, "An error message", causes[3]) { count("attempts", 4) }
        }

        assertEquals(listOf(Level.DEBUG, Level.INFO, Level.WARN, Level.ERROR), records.map { it.level })
        assertEquals(
            listOf("A debug message", "An info message", "A warn message", "An error message"),
            records.map { it.formattedMessage },
        )
        records.forEachIndexed { index, record ->
            assertSame(causes[index], assertIs<ThrowableProxy>(record.throwableProxy).throwable)
            assertEquals(listOf("event.name" to "probe.happened", "attempts" to index + 1L), record.fields)
        }
    }

    @Test
    fun `a record carries the name first, then the fields in the order the block adds them`() {
        val cause = IllegalStateException("the cause")

        val record = captureEvents {
            events.info(PROBE, "Something\nhappened", cause) {
                guild(GuildId(42))
                user(UserId(-1L))
                channel(ChannelId(3))
                role(RoleId(4))
                message(MessageId(5))
                plugin(PluginId("reminders"))
                job(JobId("reminders.sweep"))
                count("attempts", 3)
                count("rows", 5_000_000_000L)
                flag("dry_run", true)
                duration("elapsed", 1500.microseconds)
                duration("wait_ms", 2.seconds)
                duration("forever", Duration.INFINITE)
                text("reason", "a\nb", 3)
            }
        }.single()

        assertEquals(Level.INFO, record.level)
        assertEquals("""Something\nhappened""", record.formattedMessage)
        assertSame(cause, assertIs<ThrowableProxy>(record.throwableProxy).throwable)
        assertEquals(
            listOf<Pair<String, Any?>>(
                "event.name" to "probe.happened",
                "guild.id" to "42",
                "user.id" to "18446744073709551615",
                "channel.id" to "3",
                "role.id" to "4",
                "message_id" to "5",
                "plugin.id" to "reminders",
                "job.id" to "reminders.sweep",
                "attempts" to 3L,
                "rows" to 5_000_000_000L,
                "dry_run" to true,
                "elapsed_ms" to 1L,
                "wait_ms" to 2000L,
                "forever_ms" to Long.MAX_VALUE,
                "reason" to "a\\\u2026",
            ),
            record.fields,
        )
    }

    @Test
    fun `a message longer than a text field's limit is logged whole`() {
        val message = "a".repeat(513)

        val record = captureEvents { events.info(PROBE, message) }.single()

        assertEquals(message, record.formattedMessage)
    }

    @Test
    fun `a field set kept after the call changes no record`() {
        var kept: EventFields? = null

        val record = captureEvents {
            events.info(PROBE, "Something happened") {
                count("one", 1)
                kept = this
            }
            kept?.count("two", 2)
        }.single()

        assertEquals(setOf("one", "two"), kept?.entries?.keys)
        assertEquals(listOf("event.name" to "probe.happened", "one" to 1L), record.fields)
    }

    @Test
    fun `an extension function of a module adds the same fields to two events`() {
        val records = captureEvents {
            events.info(PROBE, "Something happened") { member(GuildId(42), UserId(7)) }
            events.warn(EventName("probe.failed"), "Something failed") { member(GuildId(42), UserId(7)) }
        }

        assertEquals(
            listOf<List<Pair<String, Any?>>>(
                listOf("event.name" to "probe.happened", "guild.id" to "42", "user.id" to "7"),
                listOf("event.name" to "probe.failed", "guild.id" to "42", "user.id" to "7"),
            ),
            records.map { it.fields },
        )
    }

    private fun EventFields.member(guild: GuildId, user: UserId) {
        guild(guild)
        user(user)
    }
    //endregion

    //region The block
    @Test
    fun `a level that is off neither runs the block nor logs`() {
        var ran = false

        val records = captureEvents(Level.INFO) { events.debug(PROBE, "Something happened") { ran = true } }

        assertEquals(emptyList(), records)
        assertFalse(ran)
    }

    @Test
    fun `the block runs once, on the calling thread`() {
        val threads = mutableListOf<Thread>()

        captureEvents { events.info(PROBE, "Something happened") { threads += Thread.currentThread() } }

        assertEquals(listOf(Thread.currentThread()), threads)
    }

    @Test
    fun `a block that throws leaves the event logged with the fields so far and a warning after it`() {
        val records = captureEvents {
            events.info(PROBE, "Something happened") {
                count("attempts", 1)
                check(false) { "block failed" }
                flag("later", true)
            }
        }

        assertEquals(listOf(Level.INFO, Level.WARN), records.map { it.level })
        assertEquals(listOf("event.name" to "probe.happened", "attempts" to 1L), records[0].fields)
        assertEquals("Something happened", records[0].formattedMessage)
        assertReport("The event probe.happened was logged with only a part of its fields", records[1])
        assertEquals("block failed", records[1].throwableProxy.message)
    }

    @Test
    fun `an Error thrown in the block reaches the caller and nothing is logged`() {
        val records = captureEvents {
            assertFailsWith<NotImplementedError> {
                events.info(PROBE, "Something happened") { throw NotImplementedError("not built") }
            }
        }

        assertEquals(emptyList(), records)
    }

    @Test
    fun `a wrong key is reported by its position, with no key and no value`() {
        val records = captureEvents {
            events.info(PROBE, "Something happened") {
                text("SECRET Key", "token")
                count("attempts", 1)
                count("attempts", 2)
            }
        }

        assertEquals(3, records.size)
        assertEquals(listOf("event.name" to "probe.happened", "attempts" to 1L), records[0].fields)
        assertReport(
            "The event probe.happened was logged without field 1, whose key is not valid: " +
                "expected ${NameSyntax.expected(64)}",
            records[1],
        )
        assertReport(
            "The event probe.happened was logged without field 3, whose key equals another key of the event, " +
                "or one is the start of the other up to a dot",
            records[2],
        )
        records.drop(1).forEach { assertNull(it.throwableProxy) }
    }

    @Test
    fun `a wrong key is reported before the block that then throws`() {
        val records = captureEvents {
            events.info(PROBE, "Something happened") {
                count("attempts", 1)
                count("attempts", 2)
                error("block failed")
            }
        }

        assertEquals(3, records.size)
        assertEquals(Level.INFO, records[0].level)
        assertEquals(listOf("event.name" to "probe.happened", "attempts" to 1L), records[0].fields)
        assertReport(
            "The event probe.happened was logged without field 2, whose key equals another key of the event, " +
                "or one is the start of the other up to a dot",
            records[1],
        )
        assertNull(records[1].throwableProxy)
        assertReport("The event probe.happened was logged with only a part of its fields", records[2])
        assertEquals("block failed", records[2].throwableProxy.message)
    }
    //endregion

    //region A failing backend
    @Test
    fun `an appender that fails is reported and the call returns`() {
        val logger = LoggerFactory.getLogger("com.spartanlabs") as Logger
        val given = ListAppender<ILoggingEvent>().apply { context = logger.loggerContext; start() }
        val failing = FailingAppender(given)
        val before = logger.level
        val additive = logger.isAdditive

        logger.level = Level.DEBUG
        logger.isAdditive = false
        logger.addAppender(failing)
        try {
            events.info(PROBE, "Something happened") {
                count("attempts", 1)
                count("Wrong Key", 2)
                error("block failed")
            }
        } finally {
            logger.detachAppender(failing)
            logger.isAdditive = additive
            logger.level = before
        }

        // The one line stands in place of the reports on the wrong key and on the block.
        val record = given.list.single()
        assertReport("The event probe.happened could not be logged", record)
        assertEquals("the appender failed", record.throwableProxy.message)
    }

    @Test
    fun `a backend that fails at the level check leaves the call returning`() {
        val context = (LoggerFactory.getLogger("com.spartanlabs") as Logger).loggerContext
        val filter = FailingFilter()

        context.addTurboFilter(filter)
        try {
            events.info(PROBE, "Something happened") { count("attempts", 1) }
        } finally {
            context.turboFilterList.remove(filter)
        }

        assertTrue(filter.asked >= 1)
    }

    @Test
    fun `a backend that fails at the level check alone is reported with its exception`() {
        val context = (LoggerFactory.getLogger("com.spartanlabs") as Logger).loggerContext
        val filter = FailingFilter(failures = 1)

        val records = captureEvents {
            context.addTurboFilter(filter)
            try {
                events.info(PROBE, "Something happened") { count("attempts", 1) }
            } finally {
                context.turboFilterList.remove(filter)
            }
        }

        val record = records.single()
        assertReport("The event probe.happened could not be logged", record)
        assertSame(filter.failure, assertIs<ThrowableProxy>(record.throwableProxy).throwable)
    }

    // Fails on a record that has a key-value, as an event does, and hands every other one, as a report is, to [given].
    private class FailingAppender(private val given: ListAppender<ILoggingEvent>) : Appender<ILoggingEvent> by given {
        override fun doAppend(event: ILoggingEvent) {
            if (!event.keyValuePairs.isNullOrEmpty()) error("the appender failed")
            given.doAppend(event)
        }
    }

    // Counts the questions whether a record may be logged, fails with [failure] on the first [failures] of them, every
    // one unless the call says otherwise, and leaves the rest to the logger's level.
    private class FailingFilter(private val failures: Int = Int.MAX_VALUE) : TurboFilter() {
        val failure = IllegalStateException("the filter failed")

        var asked: Int = 0
            private set

        override fun decide(
            marker: Marker?,
            logger: Logger?,
            level: Level?,
            format: String?,
            params: Array<out Any?>?,
            t: Throwable?,
        ): FilterReply {
            asked++
            if (asked <= failures) throw failure
            return FilterReply.NEUTRAL
        }
    }
    //endregion

    // A report is a plain line at WARN: a message and no key-value.
    private fun assertReport(message: String, record: ILoggingEvent) {
        assertEquals(Level.WARN, record.level)
        assertEquals(message, record.formattedMessage)
        assertEquals(emptyList(), record.fields)
    }
}
