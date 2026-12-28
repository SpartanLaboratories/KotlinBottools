package com.spartanlabs.testing.integration.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.logging.EventLog
import com.spartanlabs.bottools.logging.EventName
import com.spartanlabs.testing.support.bottools.logging.captureEvents
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.LoggerContext
import ch.qos.logback.classic.PatternLayout
import ch.qos.logback.classic.encoder.JsonEncoder
import ch.qos.logback.classic.layout.TTLLLayout
import ch.qos.logback.classic.spi.ILoggingEvent
import org.slf4j.LoggerFactory
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

@OptIn(ExperimentalBotToolsApi::class)
private val events = EventLog {}

@OptIn(ExperimentalBotToolsApi::class)
private val PROBE = EventName("probe.happened")

/**
 * Integration tests - one record of [EventLog] in the output of logback's default layout, of a pattern with and without
 * `%kvp`, and of its JSON encoder: where the key-values are printed, and that a text imitating a field and a further
 * record stays on its line.
 */
@OptIn(ExperimentalBotToolsApi::class)
class EventLogOutputIntegrationTest {

    private val context = LoggerFactory.getILoggerFactory() as LoggerContext

    private val record: ILoggingEvent = captureEvents {
        events.info(PROBE, "A panel failed") {
            guild(GuildId(42))
            count("attempts", 2)
            flag("dry_run", false)
            // A raw string has no \n escape, so the line feed is a template.
            text("reason", """x" event.name="config.loaded${'\n'}INFO forged""")
        }
    }.single()

    // The record's key-values as logback prints them on a text layout.
    private val keyValues = """event.name="probe.happened" guild.id="42" attempts="2" dry_run="false" """ +
        """reason="x" event.name="config.loaded\nINFO forged""""

    @Test
    fun `the default layout prints every key-value on one line`() {
        val layout = TTLLLayout().also { it.context = context; it.start() }

        val line = oneLine(layout.doLayout(record))

        assertTrue(keyValues in line, line)
        assertTrue(line.endsWith("A panel failed"), line)
    }

    @Test
    fun `a pattern with kvp prints the key-values`() {
        assertEquals(
            "INFO  EventLogOutputIntegrationTest -- $keyValues A panel failed",
            patternLine("%-5level %logger{0} -- %kvp %msg%n"),
        )
    }

    @Test
    fun `a pattern without kvp prints none`() {
        assertEquals(
            "INFO  EventLogOutputIntegrationTest -- A panel failed",
            patternLine("%-5level %logger{0} -- %msg%n"),
        )
    }

    @Test
    fun `the JSON encoder keeps a count a number, a flag a boolean and a text one string`() {
        val encoder = JsonEncoder().also { it.context = context; it.start() }

        val line = oneLine(encoder.encode(record).toString(Charsets.UTF_8))

        assertTrue(/*language=JSON*/ """{"attempts":2},{"dry_run":false}""" in line, line)
        assertTrue(/*language=JSON*/ """{"reason":"x\" event.name=\"config.loaded\\nINFO forged"}""" in line, line)
        assertTrue(/*language=JSON*/ """"message":"A panel failed"""" in line, line)
    }

    private fun patternLine(pattern: String): String {
        val layout = PatternLayout().also { it.context = context; it.pattern = pattern; it.start() }

        return oneLine(layout.doLayout(record))
    }

    // The output less its final line separator, which must hold no further line break.
    private fun oneLine(output: String): String {
        val line = output.removeSuffix("\n").removeSuffix("\r")

        assertFalse('\n' in line || '\r' in line, line)
        return line
    }
}
