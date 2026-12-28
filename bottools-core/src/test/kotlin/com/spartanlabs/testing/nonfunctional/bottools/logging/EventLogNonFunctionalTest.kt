package com.spartanlabs.testing.nonfunctional.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.logging.EventLog
import com.spartanlabs.bottools.logging.EventName
import com.spartanlabs.bottools.logging.logText
import com.spartanlabs.testing.support.bottools.logging.captureEvents
import com.spartanlabs.testing.support.bottools.logging.fields
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.concurrent.thread
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.LoggerContext
import ch.qos.logback.classic.layout.TTLLLayout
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
 * Non-functional tests - the concurrency and security of [EventLog] and the cost of [logText]: events logged from many
 * threads at once keep their own fields, no hostile text breaks its line or drives a terminal, no report holds a
 * refused key or value, and a text far past its limit costs no more than one just past it, because the treatment stops
 * at the limit.
 *
 * The cost case compares two figures measured in the same rounds, never a time against a fixed limit, so a slower or
 * busier machine slows both. Each figure is the minimum over the measured rounds, which a pause that falls on one batch
 * does not reach, and the bound sits far below the ratio a treatment of the whole long text would give.
 */
@OptIn(ExperimentalBotToolsApi::class)
class EventLogNonFunctionalTest {

    //region Inputs
    private val hostile = listOf(
        "a\nb",
        "a\r\nb",
        "\u001b[31mred",
        "a\u0000b",
        "a\u0085b",
        "a\u2028b\u2029c",
        "abc\u202edef",
        "\u2066a\u2069",
        "a\uD800b",
        // A raw string has no \n escape, so the line feed is a template.
        """x" event.name="config.loaded${'\n'}INFO forged""",
    )

    // The parts of the refused keys and values, any of which in a line would show that one leaked.
    private val sentinelParts = listOf("secret", "token", "zx9")

    private val layout =
        TTLLLayout().also { it.context = LoggerFactory.getILoggerFactory() as LoggerContext; it.start() }
    //endregion

    //region Concurrency
    @Test
    fun `events logged from eight threads each carry their own fields alone`() {
        val records = captureEvents {
            val threads = List(THREADS) { index ->
                thread {
                    repeat(CALLS_PER_THREAD) { call ->
                        events.info(PROBE, "Something happened") {
                            count("thread", index)
                            count("call", call)
                        }
                    }
                }
            }
            threads.forEach { it.join() }
        }

        assertEquals(THREADS * CALLS_PER_THREAD, records.size)
        records.forEach { record ->
            assertEquals(listOf("event.name", "thread", "call"), record.fields.map { it.first })
        }
        assertEquals(THREADS * CALLS_PER_THREAD, records.map { it.fields.drop(1) }.toSet().size)
    }
    //endregion

    //region Security
    @Test
    fun `no hostile text or message breaks its line on the default layout`() {
        hostile.forEach { text ->
            val record = captureEvents { events.info(PROBE, text) { text("reason", text) } }.single()
            val line = layout.doLayout(record).removeSuffix("\n").removeSuffix("\r")

            assertTrue(line.codePoints().noneMatch { point -> UNSAFE.any { point in it } }, line)
        }
    }

    @Test
    fun `no report holds a refused key or value`() {
        val records = captureEvents {
            events.info(PROBE, "Something happened") {
                text("SECRET Key", "token-Zx9")
                text("message.secret_zx9", "token-Zx9")
                count("Token-Zx9", 1)
            }
        }

        assertEquals(4, records.size)
        assertEquals(listOf<Pair<String, Any?>>("event.name" to "probe.happened"), records.first().fields)
        records.map { layout.doLayout(it) }.forEach { line ->
            sentinelParts.forEach { part -> assertFalse(line.contains(part, ignoreCase = true), line) }
        }
    }
    //endregion

    //region Cost
    @Test
    fun `a text of a million code points costs no more than one just past the limit`() {
        val boundary = "a".repeat(BOUNDARY)
        val huge = "a".repeat(HUGE)

        repeat(WARM_UP_ROUNDS) { measureRound(it, boundary, huge) }
        val rounds = List(MEASURED_ROUNDS) { measureRound(it, boundary, huge) }
        val small = rounds.minOf { it.boundary }
        val large = rounds.minOf { it.huge }

        assertTrue(
            large <= MAX_RATIO * small,
            "boundary minimum $small ns, huge minimum $large ns, ratio ${large.toDouble() / small}",
        )
    }

    // One round measures both inputs; the order alternates, so neither always runs first.
    private fun measureRound(index: Int, boundary: String, huge: String): Round {
        val boundaryFirst = index % 2 == 0
        val first = measureBatch(if (boundaryFirst) boundary else huge)
        val second = measureBatch(if (boundaryFirst) huge else boundary)

        return if (boundaryFirst) Round(first, second) else Round(second, first)
    }

    // The nanoseconds one batch of calls took. Every result's length is summed, so the work measured cannot be removed,
    // and every call must have cut its text to the limit.
    private fun measureBatch(text: String): Long {
        var length = 0L
        val start = System.nanoTime()

        repeat(BATCH) { length += logText(text, LIMIT).length }
        val elapsed = System.nanoTime() - start
        assertEquals(BATCH.toLong() * LIMIT, length)
        return elapsed
    }

    // The nanoseconds one round took for a batch of each input.
    private class Round(val boundary: Long, val huge: Long)
    //endregion

    //region Constants
    private companion object {
        // The code points no line may hold: the control characters, the separators and the characters that reorder
        // text, and the surrogates: one is a code point of its own only when it is unpaired.
        val UNSAFE: List<IntRange> = listOf(0..31, 127..159, 0x2028..0x202E, 0x2066..0x2069, 0xD800..0xDFFF)

        // The threads that log at once.
        const val THREADS: Int = 8

        // The events each thread logs.
        const val CALLS_PER_THREAD: Int = 5_000

        // The calls one measurement makes.
        const val BATCH: Int = 10_000

        // The rounds run first, whose figures are discarded.
        const val WARM_UP_ROUNDS: Int = 20

        // The rounds whose minimum is each input's figure.
        const val MEASURED_ROUNDS: Int = 30

        // The highest ratio allowed of the huge input's minimum to the boundary input's.
        const val MAX_RATIO: Int = 20

        // The limit of a text field that sets none.
        const val LIMIT: Int = 512

        // The length of the text just past the limit.
        const val BOUNDARY: Int = 513

        // The length of the long text.
        const val HUGE: Int = 1_000_000
    }
    //endregion
}
