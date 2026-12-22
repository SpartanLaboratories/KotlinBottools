package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodecs
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Duration.Companion.nanoseconds
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
//endregion

/**
 * Component tests - [TextCodecs.duration]: the factory refuses an empty range, a lower bound not above zero and an
 * infinite bound, `encode` and `format` refuse a duration outside the range, `decode` reads exactly
 * `Duration.toIsoString()` output, `parse` reads every form `Duration.parseOrNull` reads and the range then rejects
 * zero, negatives and infinity, and an overflowing text is a failure, not an exception. The codec's type is
 * `kotlin.time.Duration`.
 */
class TextCodecsDurationTest {

    private val codec = TextCodecs.duration(1.seconds..7.days)

    @Test
    fun `the factory refuses an empty range, a bound not above zero and an infinite bound`() {
        listOf(
            7.days..1.seconds,
            Duration.ZERO..1.seconds,
            (-1).seconds..1.seconds,
            Duration.INFINITE..Duration.INFINITE,
            1.seconds..Duration.INFINITE,
        ).forEach { range -> assertFailsWith<IllegalArgumentException>("$range") { TextCodecs.duration(range) } }
        assertEquals(Result.success(1.minutes), TextCodecs.duration(1.minutes..1.minutes).decode("PT1M"))
    }

    @Test
    fun `encode and format refuse a duration outside the range`() {
        listOf(Duration.ZERO, (-1).seconds, Duration.INFINITE, 8.days, 1.nanoseconds).forEach { value ->
            val encoded = assertFailsWith<IllegalArgumentException>("$value") { codec.encode(value) }
            val formatted = assertFailsWith<IllegalArgumentException>("$value") { codec.format(value) }

            assertEquals("The value cannot be held by this codec: expected ${codec.expects}", encoded.message)
            assertEquals(encoded.message, formatted.message)
        }
    }

    @Test
    fun `decode reads exactly the ISO text and parse reads the other forms`() {
        assertEquals(Result.success(1.days), codec.decode("PT24H"))
        assertEquals(Result.success(90.seconds), codec.decode("PT1M30S"))
        assertEquals(Result.success(1.5.seconds), codec.decode("PT1.500S"))
        listOf("P1D", "PT90S", "PT1.5S").forEach { text ->
            assertFailure(codec.decode(text), text)
            assertEquals(Duration.parse(text), codec.parse(text).getOrThrow(), text)
        }
    }

    @Test
    fun `parse reads every form parseOrNull reads and the range rejects zero, negatives and infinity`() {
        assertEquals(Result.success(10.seconds), codec.parse("10s"))
        assertEquals(Result.success(90.minutes), codec.parse("1h 30m"))
        assertEquals(Result.success(90.minutes), codec.parse(" PT1H30M "))
        assertEquals(Result.success(1.days), codec.parse("P1D"))
        assertEquals(Result.success(36.hours), codec.parse("1.5d"))
        listOf("0s", "-5s", "Infinity", "-Infinity", "PT0S").forEach { assertFailure(codec.parse(it), it) }
    }

    @Test
    fun `an overflowing text is a failure, not an exception`() {
        listOf("99999999999999999999d", "PT99999999999999999999H").forEach {
            assertFailure(codec.decode(it), it)
            assertFailure(codec.parse(it), it)
        }
    }

    @Test
    fun `the codec's type is kotlin time Duration`() {
        // The declared type is checked by the compiler: the codec reads and writes kotlin.time.Duration.
        val read: Duration = codec.parse("1s").getOrThrow()

        assertEquals(1.seconds, read)
        assertEquals("PT1S", codec.encode(read))
    }

    private fun assertFailure(result: Result<Duration>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }
}
