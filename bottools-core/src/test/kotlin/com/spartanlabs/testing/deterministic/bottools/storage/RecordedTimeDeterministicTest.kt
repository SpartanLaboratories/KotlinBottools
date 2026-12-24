package com.spartanlabs.testing.deterministic.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.RecordedTime
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Deterministic tests - the time [RecordedTime.At] keeps for a given one: whole milliseconds, and the nearest time a
 * [Long] of milliseconds holds for one beyond it.
 */
class RecordedTimeDeterministicTest {

    @Test
    fun `the part of a time below a millisecond is dropped`() {
        val kept = mapOf(
            "2026-12-24T10:00:00Z" to "2026-12-24T10:00:00Z",
            "2026-12-24T10:00:00.123Z" to "2026-12-24T10:00:00.123Z",
            "2026-12-24T10:00:00.123000001Z" to "2026-12-24T10:00:00.123Z",
            "2026-12-24T10:00:00.123999999Z" to "2026-12-24T10:00:00.123Z",
        )

        kept.forEach { (given, stored) ->
            assertEquals(Instant.parse(stored), RecordedTime.At(Instant.parse(given)).time, given)
        }
    }

    @Test
    fun `a time beyond a Long of milliseconds is kept at its bound`() {
        val kept = mapOf(
            Instant.fromEpochMilliseconds(Long.MAX_VALUE) to Long.MAX_VALUE,
            Instant.fromEpochSeconds(Long.MAX_VALUE) to Long.MAX_VALUE,
            Instant.fromEpochMilliseconds(Long.MIN_VALUE) to Long.MIN_VALUE,
            Instant.fromEpochSeconds(Long.MIN_VALUE) to Long.MIN_VALUE,
        )

        kept.forEach { (given, stored) ->
            assertEquals(Instant.fromEpochMilliseconds(stored), RecordedTime.At(given).time)
        }
    }
}
