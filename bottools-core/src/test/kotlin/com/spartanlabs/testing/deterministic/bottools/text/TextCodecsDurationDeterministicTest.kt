package com.spartanlabs.testing.deterministic.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.milliseconds
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Duration.Companion.nanoseconds
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
//endregion

/**
 * Deterministic tests - [TextCodecs.duration] from one second to seven days, and from one nanosecond to 365 days for
 * the small values: the literal duration or failure `decode` and `parse` give each text, and the literal text `encode`
 * and `format` write. Every literal is the Kotlin 2.5.0 standard library's output, so the table also pins that a
 * Kotlin release does not change the stored form.
 */
class TextCodecsDurationDeterministicTest {

    private val week = TextCodecs.duration(1.seconds..7.days)
    private val year = TextCodecs.duration(1.nanoseconds..365.days)

    @Test
    fun `the decode table`() {
        listOf(
            "PT1S" to 1.seconds,
            "PT1M30S" to 90.seconds,
            "PT1H30M" to 90.minutes,
            "PT24H" to 1.days,
            "PT168H" to 7.days,
            "PT1.500S" to 1.5.seconds,
        ).forEach { (text, value) -> assertEquals(Result.success(value), week.decode(text), text) }
        listOf(
            "PT0S", "PT0.999S", "PT169H", "PT-1S", "-PT1S", "Infinity", "PT9999999999999H", "1h 30m", "P1D", "PT1.5S",
            "PT90S", " PT1S", "PT1S ", "", "10", "10s",
        ).forEach { assertFailure(week, week.decode(it), it) }
    }

    @Test
    fun `the parse table`() {
        listOf(
            "10s" to 10.seconds,
            "1h 30m" to 90.minutes,
            "1h30m" to 90.minutes,
            "PT1H30M" to 90.minutes,
            "90s" to 90.seconds,
            "1.5h" to 90.minutes,
            "P1D" to 1.days,
            "+30s" to 30.seconds,
            " 30s " to 30.seconds,
            "7d" to 7.days,
        ).forEach { (text, value) -> assertEquals(Result.success(value), week.parse(text), text) }
        listOf("0s", "-5s", "Infinity", "+Infinity", "10", "10 s", "", "PT0S", "8d", "99999999999999999999d").forEach {
            assertFailure(week, week.parse(it), it)
        }
    }

    @Test
    fun `the encode table`() {
        assertEquals("PT1M30S", week.encode(90.seconds))
        assertEquals("PT1.500S", week.encode(1.5.seconds))
        assertEquals("PT168H", week.encode(7.days))
        assertEquals("PT0.001S", year.encode(1.milliseconds))
    }

    @Test
    fun `the format table`() {
        assertEquals("1h 30m", week.format(90.minutes))
        assertEquals("1s", week.format(1.seconds))
        assertEquals("1.5s", week.format(1.5.seconds))
        assertEquals("7d", week.format(7.days))
        assertEquals("1d 12h", week.format(36.hours))
        assertEquals("140.884ms", year.format(140.884.milliseconds))
    }

    private fun assertFailure(codec: TextCodec<Duration>, result: Result<Duration>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }
}
