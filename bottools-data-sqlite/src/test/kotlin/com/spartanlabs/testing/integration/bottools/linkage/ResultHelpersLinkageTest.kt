package com.spartanlabs.testing.integration.bottools.linkage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.result.flatMap
import com.spartanlabs.bottools.result.foldFailure
import com.spartanlabs.bottools.result.recoverFailure
import com.spartanlabs.bottools.result.suspendCatching
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.NonCancellable
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.awaitCancellation
import kotlinx.coroutines.cancelAndJoin
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeout
import kotlinx.coroutines.yield
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertIsNot
import kotlin.test.assertSame
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Integration tests - the result helpers link across modules: `flatMap`, `recoverFailure` and `foldFailure` are
 * inlined into this module's code with lambdas that really suspend, and `suspendCatching` is called from it, each on
 * a real dispatcher and on the test scheduler. There is no production class of this module under test.
 */
class ResultHelpersLinkageTest {

    private val local = LocalFailure("local")
    private val format = ValueFormatException("a whole number")

    //region flatMap
    @Test
    fun `flatMap runs a lambda that suspends`() = inBothContexts {
        assertSuccess(2, Result.success(1).flatMap { delay(1); Result.success(it + 1) })
    }

    @Test
    fun `two suspending flatMaps chain`() = inBothContexts {
        val chained = Result.success(1)
            .flatMap { delay(1); Result.success(it + 1) }
            .flatMap { yield(); Result.success(it + 1) }

        assertSuccess(3, chained)
    }

    @Test
    fun `flatMap runs a lambda that calls a suspend function`() = inBothContexts {
        assertSuccess(2, Result.success(1).flatMap { suspendResult(it) })
    }

    @Test
    fun `flatMap runs a lambda that calls suspendCatching`() = inBothContexts {
        assertSuccess(2, Result.success(1).flatMap { value -> suspendCatching { suspendInt(value) } })
    }

    @Test
    fun `flatMap chains on the result of suspendCatching`() = inBothContexts {
        assertSuccess(3, suspendCatching { suspendInt(1) }.flatMap { suspendResult(it) })
    }

    @Test
    fun `flatMap skips its lambda on a failure and returns that failure`() = inBothContexts {
        var ran = false

        val result = Result.failure<Int>(local).flatMap { ran = true; suspendResult(it) }

        assertSame(local, result.exceptionOrNull())
        assertFalse(ran)
    }

    @Test
    fun `flatMap returns the failure its suspending lambda returns`() = inBothContexts {
        assertSame(local, Result.success(1).flatMap { delay(1); Result.failure<Int>(local) }.exceptionOrNull())
    }
    //endregion

    //region recoverFailure
    @Test
    fun `recoverFailure recovers this module's kind with a suspending lambda`() = inBothContexts {
        assertSuccess(2, Result.failure<Int>(local).recoverFailure<LocalFailure, Int> { suspendInt(1) })
    }

    @Test
    fun `recoverFailure recovers a kind of the core module`() = inBothContexts {
        assertSuccess(2, Result.failure<Int>(format).recoverFailure<ValueFormatException, Int> { suspendInt(1) })
    }

    @Test
    fun `recoverFailure recovers any kind through the base`() = inBothContexts {
        assertSuccess(2, Result.failure<Int>(local).recoverFailure<BotToolsException, Int> { suspendInt(1) })
    }

    @Test
    fun `recoverFailure returns another kind untouched`() = inBothContexts {
        val result = Result.failure<Int>(format).recoverFailure<LocalFailure, Int> { suspendInt(1) }

        assertSame(format, result.exceptionOrNull())
    }

    @Test
    fun `recoverFailure keeps a success`() = inBothContexts {
        assertSuccess(5, Result.success(5).recoverFailure<LocalFailure, Int> { suspendInt(1) })
    }

    @Test
    fun `recoverFailure recovers with a Result as the value`() = inBothContexts {
        val result = Result.failure<Result<Int>>(local).recoverFailure<LocalFailure, Result<Int>> { suspendResult(1) }

        assertSuccess(Result.success(2), result)
    }
    //endregion

    //region foldFailure
    @Test
    fun `foldFailure gives an Int from a suspending branch`() = inBothContexts {
        assertEquals(2, Result.success(1).foldFailure({ delay(1); it + 1 }, { yield(); -1 }))
        assertEquals(-1, Result.failure<Int>(local).foldFailure({ delay(1); it + 1 }, { yield(); -1 }))
    }

    @Test
    fun `foldFailure gives a String from a suspending branch`() = inBothContexts {
        assertEquals("value 1", Result.success(1).foldFailure({ delay(1); "value $it" }, { yield(); "failed" }))
        assertEquals("failed", Result.failure<Int>(local).foldFailure({ delay(1); "value $it" }, { yield(); "failed" }))
    }

    @Test
    fun `foldFailure gives a Result from a suspending branch`() = inBothContexts {
        val folded: Result<Int> =
            Result.success(1).foldFailure({ delay(1); Result.success(it + 1) }, { Result.failure(it) })

        assertSuccess(2, folded)
    }

    @Test
    fun `foldFailure runs a branch that calls a suspend function`() = inBothContexts {
        assertSuccess(1, Result.failure<Int>(local).foldFailure({ suspendResult(it) }, { suspendResult(0) }))
    }

    @Test
    fun `foldFailure rethrows a foreign failure`() = inBothContexts {
        val foreign = IllegalStateException("not an expected failure")

        val thrown = assertFailsWith<IllegalStateException> {
            Result.failure<Int>(foreign).foldFailure({ suspendInt(it) }, { -1 })
        }

        assertSame(foreign, thrown)
    }

    @Test
    fun `foldFailure throws a captured timeout wrapped in an IllegalStateException`() = inBothContexts {
        val thrown = assertFailsWith<IllegalStateException> {
            suspendCatching { withTimeout(10) { delay(1_000) } }.foldFailure({ suspendInt(1) }, { -1 })
        }

        assertIsNot<CancellationException>(thrown)
        assertIs<TimeoutCancellationException>(thrown.cause)
        assertTrue(isActive)
    }
    //endregion

    //region suspendCatching
    @Test
    fun `suspendCatching captures the value of a block that suspends`() = inBothContexts {
        assertSuccess(5, suspendCatching { delay(1); 5 })
    }

    @Test
    fun `suspendCatching does not flatten a Result its block returns`() = inBothContexts {
        assertSuccess(Result.success(5), suspendCatching { yield(); Result.success(5) })
    }

    @Test
    fun `suspendCatching captures the Result of a suspend function`() = inBothContexts {
        assertSuccess(Result.success(5), suspendCatching { suspendResult(4) })
    }

    @Test
    fun `suspendCatching captures a failure thrown after a suspension`() = inBothContexts {
        val failure = suspendCatching<Int> { delay(1); error("boom") }.exceptionOrNull()

        assertIs<IllegalStateException>(failure)
        assertEquals("boom", failure.message)
    }

    @Test
    fun `a caller cancelled while the block is suspended runs nothing after the call`() = inBothContexts {
        var continued = false
        // Undispatched, the child runs to its first suspension before launch returns, so the cancel lands in the block.
        val job = launch(start = CoroutineStart.UNDISPATCHED) {
            suspendCatching { awaitCancellation() }
            continued = true
        }

        job.cancelAndJoin()

        assertFalse(continued)
        assertTrue(job.isCancelled)
    }

    @Test
    fun `a cancellation thrown while the caller is active is a failure`() = inBothContexts {
        val thrown = CancellationException("nothing is cancelled")

        assertSame(thrown, suspendCatching<Int> { yield(); throw thrown }.exceptionOrNull())
        assertTrue(isActive)
    }

    @Test
    fun `an inner timeout is a failure`() = inBothContexts {
        val result = suspendCatching { withTimeout(10) { delay(1_000) } }

        assertIs<TimeoutCancellationException>(result.exceptionOrNull())
        assertTrue(isActive)
    }

    @Test
    fun `a cancelled caller receives its block's failure and is cancelled at its next yield`() = inBothContexts {
        val failure = IOException("lower level")
        val entered = CompletableDeferred<Unit>()
        val released = CompletableDeferred<Unit>()
        var received: Throwable? = null
        var resumed = false
        val job = launch(start = CoroutineStart.UNDISPATCHED) {
            received = suspendCatching<Int> {
                // The block is held here: the caller is cancelled while it is held, and then the block is released.
                withContext(NonCancellable) {
                    entered.complete(Unit)
                    released.await()
                }
                throw failure
            }.exceptionOrNull()
            yield()
            resumed = true
        }

        entered.await()
        job.cancel()
        released.complete(Unit)
        job.join()

        assertSame(failure, received)
        assertFalse(resumed)
    }

    @Test
    fun `a cancelled caller receives the value of a block that finishes`() = inBothContexts {
        val entered = CompletableDeferred<Unit>()
        val released = CompletableDeferred<Unit>()
        var received: Result<Int>? = null
        val job = launch(start = CoroutineStart.UNDISPATCHED) {
            received = suspendCatching {
                // The block is held here: the caller is cancelled while it is held, and then the block is released.
                withContext(NonCancellable) {
                    entered.complete(Unit)
                    released.await()
                }
                5
            }
        }

        entered.await()
        job.cancel()
        released.complete(Unit)
        job.join()

        assertEquals(Result.success(5), received)
    }

    @Test
    fun `a cancelled caller's own cancellation replaces one its block throws`() = inBothContexts {
        val entered = CompletableDeferred<Unit>()
        val released = CompletableDeferred<Unit>()
        var continued = false
        var cause: Throwable? = null
        val job = launch(start = CoroutineStart.UNDISPATCHED) {
            suspendCatching<Int> {
                // The block is held here: the caller is cancelled while it is held, and then the block is released.
                withContext(NonCancellable) {
                    entered.complete(Unit)
                    released.await()
                }
                throw CancellationException("the block's")
            }
            continued = true
        }
        job.invokeOnCompletion { cause = it }

        entered.await()
        job.cancel(CancellationException("the caller's"))
        released.complete(Unit)
        job.join()

        assertFalse(continued)
        assertEquals("the caller's", cause?.message)
    }
    //endregion
}

/** A failure kind declared outside the core module, which reaches the base's protected constructor. */
private class LocalFailure(message: String) : BotToolsException(message)

private suspend fun suspendInt(value: Int): Int {
    delay(1)
    return value + 1
}

private suspend fun suspendResult(value: Int): Result<Int> {
    yield()
    return Result.success(value + 1)
}

// Runs the body on a real dispatcher and on the test scheduler: a linkage defect may show on one and not the other.
private fun inBothContexts(body: suspend CoroutineScope.() -> Unit) {
    runBlocking(Dispatchers.Default) { body() }
    runTest { body() }
}

// A linkage defect in a Result shows as a wrong box, so the success is read three ways.
private fun <T> assertSuccess(expected: T, result: Result<T>) {
    assertEquals(Result.success(expected), result)
    assertEquals(expected, result.getOrThrow())
    assertEquals(listOf(expected), result.map { listOf(it) }.getOrThrow())
}
