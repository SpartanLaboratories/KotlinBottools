package com.spartanlabs.testing.nonfunctional.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.testing.support.bottools.id.NameKind
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.concurrent.thread
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertTrue
//endregion

/**
 * Non-functional tests - the robustness, security and cost of the seven names' way in for data, each through
 * [NameKind.ALL]: an input far past the bound fails cleanly, no failure carries any part of its input, `parse` gives
 * the same results from many threads at once, and an oversized input costs no more than one just past the bound,
 * because the length is checked before the text is scanned.
 *
 * The cost case compares two figures measured in the same rounds, never a time against a fixed limit, so a slower or
 * busier machine slows both. Each figure is the minimum over the measured rounds, which a pause that falls on one batch
 * does not reach, and the bound sits far below the ratio a scan of the large input would give.
 */
class NamesNonFunctionalTest {

    //region Inputs
    private val oversized = listOf(
        "a".repeat(HUGE),
        "a.".repeat(HUGE / 2),
        "a_".repeat(HUGE / 2),
        "\u00E9".repeat(HUGE),
    )

    private val sentinels = listOf("SECRET-token-Zx9", "secret_token_zx9".repeat(10), "dota2." + "SECRET")

    // The parts of the sentinels, any of which in a message would show the input leaked.
    private val sentinelParts = listOf("secret", "token", "zx9")

    // "\uFF41" is U+FF41, the fullwidth a.
    private val mixed = listOf("dota2", "dota2.matches", "Dota2", "", "a__b", "a".repeat(BOUNDARY), "\uFF41", "a_b.c")
    //endregion

    //region Robustness and security
    @Test
    fun `an input far past the bound fails cleanly`() {
        NameKind.ALL.forEach { kind ->
            oversized.forEach { text ->
                val failure = kind.parse(text).exceptionOrNull()

                assertIs<ValueFormatException>(failure, kind.typeName)
                assertTrue(failure.message.orEmpty().length < MAX_MESSAGE_LENGTH, kind.typeName)
                assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create(text) }
            }
        }
    }

    @Test
    fun `no failure carries the input`() {
        NameKind.ALL.forEach { kind ->
            sentinels.forEach { sentinel ->
                val failure = kind.parse(sentinel).exceptionOrNull()
                assertIs<ValueFormatException>(failure, kind.typeName)
                val thrown = assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create(sentinel) }

                listOf(failure.message, failure.expected, failure.toString(), thrown.message, thrown.toString())
                    .forEach { shown -> assertHoldsNoSentinel(shown.orEmpty(), "$kind of ${sentinel.take(20)}") }
            }
            assertEquals("secret_token", kind.parse("secret_token").getOrThrow().toString(), kind.typeName)
        }
    }
    //endregion

    //region Concurrency
    @Test
    fun `parse is safe from many threads`() {
        NameKind.ALL.forEach { kind ->
            val expected = mixed.map { outcome(kind.parse(it)) }
            val results = arrayOfNulls<List<Any?>>(THREADS)
            val threads = List(THREADS) { index ->
                thread {
                    results[index] = List(CALLS_PER_THREAD) { call -> outcome(kind.parse(mixed[call % mixed.size])) }
                }
            }
            threads.forEach { it.join() }

            results.forEach { result ->
                assertEquals(List(CALLS_PER_THREAD) { expected[it % mixed.size] }, result, kind.typeName)
            }
        }
    }
    //endregion

    //region Cost
    @Test
    fun `an oversized input costs the same as one just past the bound`() {
        val boundary = "a".repeat(BOUNDARY)
        val huge = "a".repeat(HUGE)

        NameKind.ALL.forEach { kind ->
            repeat(WARM_UP_ROUNDS) { measureRound(it, kind, boundary, huge) }
            val rounds = List(MEASURED_ROUNDS) { measureRound(it, kind, boundary, huge) }
            val small = rounds.minOf { it.boundary }
            val large = rounds.minOf { it.huge }

            assertTrue(
                large <= MAX_RATIO * small,
                "$kind: boundary minimum $small ns, huge minimum $large ns, ratio ${large.toDouble() / small}",
            )
        }
    }
    //endregion

    //region Helpers
    private fun assertHoldsNoSentinel(shown: String, context: String) {
        sentinelParts.forEach { part -> assertFalse(shown.contains(part, ignoreCase = true), "$context: $shown") }
    }

    // A success as its value, a failure as its type and message, so two failures built apart compare equal.
    private fun outcome(result: Result<Any>): Any? =
        result.getOrNull() ?: result.exceptionOrNull()?.let { it::class to it.message }

    // One round measures both inputs; the order alternates, so neither always runs first.
    private fun measureRound(index: Int, kind: NameKind, boundary: String, huge: String): Round {
        val boundaryFirst = index % 2 == 0
        val first = measureBatch(kind, if (boundaryFirst) boundary else huge)
        val second = measureBatch(kind, if (boundaryFirst) huge else boundary)

        return if (boundaryFirst) Round(first, second) else Round(second, first)
    }

    // The nanoseconds one batch of parse calls took. Every result's isFailure is counted, so the work measured cannot
    // be removed, and every call must have failed.
    private fun measureBatch(kind: NameKind, text: String): Long {
        var failures = 0
        val start = System.nanoTime()

        repeat(BATCH) { if (kind.parse(text).isFailure) failures++ }
        val elapsed = System.nanoTime() - start
        assertEquals(BATCH, failures)
        return elapsed
    }

    // The nanoseconds one round took for a batch of each input.
    private class Round(val boundary: Long, val huge: Long)
    //endregion

    //region Constants
    private companion object {
        // The parse calls one measurement makes.
        const val BATCH: Int = 10_000

        // The rounds run first, whose figures are discarded.
        const val WARM_UP_ROUNDS: Int = 20

        // The rounds whose minimum is each input's figure.
        const val MEASURED_ROUNDS: Int = 30

        // The most number of times the huge input's minimum may hold the boundary input's.
        const val MAX_RATIO: Int = 20

        // The length of the input just past the bound of 64.
        const val BOUNDARY: Int = 65

        // The length of the oversized input.
        const val HUGE: Int = 1_000_000

        // The length every failure's message stays under.
        const val MAX_MESSAGE_LENGTH: Int = 300

        // The threads that call parse at once.
        const val THREADS: Int = 8

        // The parse calls each thread makes.
        const val CALLS_PER_THREAD: Int = 10_000
    }
    //endregion
}
