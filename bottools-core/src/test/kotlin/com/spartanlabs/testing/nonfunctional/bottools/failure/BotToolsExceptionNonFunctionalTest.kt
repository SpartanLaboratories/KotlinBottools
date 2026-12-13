package com.spartanlabs.testing.nonfunctional.bottools.failure

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
//endregion

/**
 * Non-functional tests - what [BotToolsException] is stackless for: a failure built on every pass of a busy path does
 * not pay for a stack trace. Deep in a call stack, building a stackless failure costs a small fraction of building an
 * exception that fills its trace.
 *
 * The test compares two figures measured in the same rounds, never a time against a fixed limit, so a slower or busier
 * machine slows both. Each figure is the minimum over the measured rounds, which a pause that falls on one batch does
 * not reach, and the bound sits far below the ratio a JVM gives.
 */
class BotToolsExceptionNonFunctionalTest {

    private val stacklessBatch = arrayOfNulls<Throwable>(BATCH)
    private val tracedBatch = arrayOfNulls<Throwable>(BATCH)

    @Test
    fun `a stackless failure built deep in a call stack costs a small fraction of a traced exception`() {
        repeat(WARM_UP_ROUNDS) { measureRound(it) }
        val rounds = List(MEASURED_ROUNDS) { measureRound(it) }
        val stackless = rounds.minOf { it.stackless }
        val traced = rounds.minOf { it.traced }

        assertTrue(
            traced >= MIN_RATIO * stackless,
            "stackless minimum $stackless ns, traced minimum $traced ns, ratio ${traced.toDouble() / stackless}",
        )
    }

    // One round measures both probes; the order alternates, so neither always runs first.
    private fun measureRound(index: Int): Round {
        val stacklessFirst = index % 2 == 0
        val first = if (stacklessFirst) measureStackless() else measureTraced()
        val second = if (stacklessFirst) measureTraced() else measureStackless()

        return if (stacklessFirst) Round(first, second) else Round(second, first)
    }

    // The time of one stackless batch. Every instance built must carry no trace, or the comparison measures nothing.
    private fun measureStackless(): Long {
        val elapsed = buildAtDepth(DEPTH, stacklessBatch) { StacklessProbe() }

        stacklessBatch.forEach { assertTrue(assertNotNull(it).stackTrace.isEmpty()) }
        return elapsed
    }

    // The time of one traced batch. A traced instance must hold the recursion's frames, or the depth was not real.
    private fun measureTraced(): Long {
        val elapsed = buildAtDepth(DEPTH, tracedBatch) { TracedProbe() }

        assertTrue(assertNotNull(tracedBatch.first()).stackTrace.size >= DEPTH)
        return elapsed
    }

    // A plain recursion, never tailrec, so every level is a real frame: filling a trace costs in proportion to them.
    private fun buildAtDepth(depth: Int, batch: Array<Throwable?>, build: () -> Throwable): Long =
        if (depth > 1) buildAtDepth(depth - 1, batch, build) else timeBatch(batch, build)

    // Builds one instance into every slot of the batch and returns the nanoseconds that took. The instances stay
    // reachable in the batch, so the work measured cannot be optimised away.
    private fun timeBatch(batch: Array<Throwable?>, build: () -> Throwable): Long {
        val start = System.nanoTime()

        for (index in batch.indices) batch[index] = build()
        return System.nanoTime() - start
    }

    // The nanoseconds one round took to build a batch of each probe.
    private class Round(val stackless: Long, val traced: Long)

    private companion object {
        // The frames of the recursion each batch is built under.
        const val DEPTH: Int = 128

        // The instances one measurement builds.
        const val BATCH: Int = 500

        // The rounds run first, whose figures are discarded.
        const val WARM_UP_ROUNDS: Int = 20

        // The rounds whose minimum is each probe's figure.
        const val MEASURED_ROUNDS: Int = 30

        // The least number of times the traced minimum must hold the stackless one.
        const val MIN_RATIO: Int = 5
    }
}

/** A failure as the library builds one: stackless. */
private class StacklessProbe : BotToolsException("probe")

/** The same exception with the stack trace the JVM fills by default. */
private class TracedProbe : Exception("probe")
