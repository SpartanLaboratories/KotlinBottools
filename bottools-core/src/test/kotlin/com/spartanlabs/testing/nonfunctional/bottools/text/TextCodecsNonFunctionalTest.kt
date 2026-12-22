package com.spartanlabs.testing.nonfunctional.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.text.CodecCase
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.CyclicBarrier
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.concurrent.thread
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertTrue
//endregion

/**
 * Non-functional tests - the robustness, security and cost of the supplied codecs' way in for text, each through
 * [CodecCase.ALL]: an input far past any bound fails cleanly, save the blank one, which a list codec holding the empty
 * list parses as that list; no failure or refusal carries any part of its input; the codecs give the same results from
 * many threads started together; and a text far past the length bound, or a list of far more short items than its
 * size, costs no more than one just past the bound, because the text codec refuses such a text on its length once it
 * has read its first character that is not whitespace, and the list codec stops at the first item beyond its size.
 *
 * The cost case compares two figures measured in the same rounds, never a time against a fixed limit, so a slower or
 * busier machine slows both. Each figure is the minimum over the measured rounds, which a pause that falls on one batch
 * does not reach, and the bound sits far below the ratio a scan of the large input would give.
 */
class TextCodecsNonFunctionalTest {

    //region Inputs
    private val oversized = listOf(
        "a".repeat(HUGE),
        "1".repeat(HUGE),
        ",".repeat(HUGE),
        "\\".repeat(HUGE),
        " ".repeat(HUGE),
        "<".repeat(HUGE),
        // A surrogate pair: one code point of two UTF-16 units.
        "\uD83D\uDE00".repeat(HUGE),
        "1,".repeat(HUGE / 2),
        "PT" + "1".repeat(HUGE),
    )

    private val sentinels = listOf(CodecCase.SENTINEL, "secret_token_zx9".repeat(10), "1,SECRET,3", "<@&SECRET>")
    //endregion

    //region Robustness and security
    @Test
    fun `an input far past any bound fails cleanly`() {
        CodecCase.ALL.forEach { case ->
            oversized.forEach { text ->
                val context = "$case of ${text.take(CONTEXT_LENGTH)}"

                assertFailsCleanly(case.codec.decode(text), "decode, $context")
                // parse trims the spaces to the empty text, the empty list of a list codec whose size range includes 0.
                if (text.isBlank() && case.name in EMPTY_LIST_HOLDERS) {
                    assertEquals(Result.success(emptyList<Any>()), case.codec.parse(text), "parse, $context")
                } else {
                    assertFailsCleanly(case.codec.parse(text), "parse, $context")
                }
            }
        }
    }

    @Test
    fun `no failure carries the input`() {
        CodecCase.ALL.forEach { case ->
            sentinels.forEach { sentinel ->
                val context = "$case of ${sentinel.take(CONTEXT_LENGTH)}"
                assertFailureHoldsNoSentinel(case.codec.decode(sentinel), context)
                assertFailureHoldsNoSentinel(case.codec.parse(sentinel), context)
            }
        }
        assertRefusalsHoldNoSentinel(TextCodecs.text(5), CodecCase.SENTINEL)
        assertRefusalsHoldNoSentinel(TextCodecs.list(TextCodecs.text(10), 1..4), listOf(CodecCase.SENTINEL))
        assertRefusalsHoldNoSentinel(TextCodecs.list(TextCodecs.text(30), 0..1), sentinels.take(2))
    }
    //endregion

    //region Concurrency
    @Test
    fun `the supplied codecs are safe from many threads`() {
        val calls = CodecCase.ALL.flatMap { calls(it) }
        val expected = calls.map { it() }
        val results = arrayOfNulls<List<Any?>>(THREADS)
        val start = CyclicBarrier(THREADS)
        val threads = List(THREADS) { index ->
            thread(start = false) {
                start.await()
                // The rotation by index gives each thread a different order of calls.
                results[index] = List(CALLS_PER_THREAD) { call -> calls[(call + index) % calls.size]() }
            }
        }
        threads.forEach { it.start() }
        threads.forEach { it.join() }

        results.forEachIndexed { index, result ->
            assertEquals(List(CALLS_PER_THREAD) { expected[(it + index) % calls.size] }, result, "thread $index")
        }
    }
    //endregion

    //region Cost
    @Test
    fun `an oversized text costs the same as one just past the bound`() {
        assertCostBounded("text", "a".repeat(BOUNDARY), "a".repeat(HUGE)) { TextCodecs.text(100).parse(it) }
        val list = TextCodecs.list(TextCodecs.int(1..9), 0..3)
        assertCostBounded("list", "1,".repeat(SMALL_LIST), "1,".repeat(HUGE / 2)) { list.parse(it) }
    }
    //endregion

    //region Helpers
    // Every call the concurrency case makes for one case: each one's result, a success as its value and a failure as
    // its type and message, so two failures built apart compare equal.
    private fun <T : Any> calls(case: CodecCase<T>): List<() -> Any?> =
        case.values.flatMap { value ->
            listOf<() -> Any?>(
                { case.codec.encode(value) },
                { case.codec.format(value) },
                { outcome(case.codec.decode(case.codec.encode(value))) },
                { outcome(case.codec.parse(case.codec.format(value))) },
            )
        } + case.invalid.flatMap { text ->
            listOf<() -> Any?>({ outcome(case.codec.decode(text)) }, { outcome(case.codec.parse(text)) })
        }

    // The result is a failure of a ValueFormatException whose message stays short.
    private fun assertFailsCleanly(result: Result<Any>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertTrue(failure.message.orEmpty().length < MAX_MESSAGE_LENGTH, context)
    }

    private fun outcome(result: Result<Any>): Any? =
        result.getOrNull() ?: result.exceptionOrNull()?.let { it::class to it.message }

    // A text a codec genuinely reads may succeed; a failure is a ValueFormatException that shows no part of the input.
    private fun assertFailureHoldsNoSentinel(result: Result<Any>, context: String) {
        val failure = result.exceptionOrNull() ?: return

        assertIs<ValueFormatException>(failure, context)
        listOf(failure.message.orEmpty(), failure.expected, failure.toString())
            .forEach { CodecCase.assertHoldsNoSentinel(it, context) }
    }

    private fun <T : Any> assertRefusalsHoldNoSentinel(codec: TextCodec<T>, value: T) {
        val encoded = assertFailsWith<IllegalArgumentException> { codec.encode(value) }
        val formatted = assertFailsWith<IllegalArgumentException> { codec.format(value) }

        listOf(encoded.message.orEmpty(), formatted.message.orEmpty(), encoded.toString())
            .forEach { CodecCase.assertHoldsNoSentinel(it, codec.expects) }
    }

    private fun assertCostBounded(name: String, small: String, huge: String, read: (String) -> Result<Any>) {
        repeat(WARM_UP_ROUNDS) { measureRound(it, small, huge, read) }
        val rounds = List(MEASURED_ROUNDS) { measureRound(it, small, huge, read) }
        val smallMinimum = rounds.minOf { it.small }
        val hugeMinimum = rounds.minOf { it.huge }

        assertTrue(
            hugeMinimum <= MAX_RATIO * smallMinimum,
            "$name: small minimum $smallMinimum ns, huge minimum $hugeMinimum ns, " +
                "ratio ${hugeMinimum.toDouble() / smallMinimum}",
        )
    }

    // One round measures both inputs; the order alternates, so neither always runs first.
    private fun measureRound(index: Int, small: String, huge: String, read: (String) -> Result<Any>): Round {
        val smallFirst = index % 2 == 0
        val first = measureBatch(if (smallFirst) small else huge, read)
        val second = measureBatch(if (smallFirst) huge else small, read)

        return if (smallFirst) Round(first, second) else Round(second, first)
    }

    // The nanoseconds one batch of reads took. Every result's isFailure is counted, so the work measured cannot be
    // removed, and every read must have failed.
    private fun measureBatch(text: String, read: (String) -> Result<Any>): Long {
        var failures = 0
        val start = System.nanoTime()

        repeat(BATCH) { if (read(text).isFailure) failures++ }
        val elapsed = System.nanoTime() - start
        assertEquals(BATCH, failures)
        return elapsed
    }

    // The nanoseconds one round took for a batch of each input.
    private class Round(val small: Long, val huge: Long)
    //endregion

    //region Constants
    private companion object {
        // The reads one measurement makes.
        const val BATCH: Int = 10_000

        // The rounds run first, whose figures are discarded.
        const val WARM_UP_ROUNDS: Int = 20

        // The rounds whose minimum is each input's figure.
        const val MEASURED_ROUNDS: Int = 30

        // The largest ratio of the huge input's minimum to the small input's.
        const val MAX_RATIO: Int = 20

        // The length of the text just past twice the text codec's maximum of 100, so it fails on its length alone.
        const val BOUNDARY: Int = 201

        // The length of the oversized input.
        const val HUGE: Int = 1_000_000

        // The items of the list just past the list codec's maximum of 3.
        const val SMALL_LIST: Int = 5

        // The length every failure's message stays under.
        const val MAX_MESSAGE_LENGTH: Int = 400

        // The longest part of an input a failure message of this test names.
        const val CONTEXT_LENGTH: Int = 40

        // The threads that call the codecs at once.
        const val THREADS: Int = 8

        // The calls each thread makes.
        const val CALLS_PER_THREAD: Int = 10_000

        // The rows of CodecCase.ALL whose list codec holds the empty list, so parse reads a blank text.
        val EMPTY_LIST_HOLDERS: Set<String> = setOf("list of ints", "list of enums")
    }
    //endregion
}
