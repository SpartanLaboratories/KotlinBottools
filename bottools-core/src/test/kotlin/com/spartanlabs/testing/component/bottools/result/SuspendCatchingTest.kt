package com.spartanlabs.testing.component.bottools.result

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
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
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.cancel
import kotlinx.coroutines.cancelAndJoin
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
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
import kotlin.test.assertNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Component tests - [suspendCatching] in isolation: it captures a value or an exception as a result, lets the calling
 * coroutine's own cancellation through, keeps a cancellation that is not the caller's as a failure, never catches an
 * `Error`, and does not flatten a result the block returns.
 */
class SuspendCatchingTest {

    private val failure = IOException("lower level")

    //region a value or an exception
    @Test fun `a value is a success`() = runTest { assertEquals(7, suspendCatching { 7 }.getOrNull()) }

    @Test
    fun `an IOException is a failure holding the same instance`() = runTest {
        assertSame(failure, suspendCatching<Int> { throw failure }.exceptionOrNull())
    }

    @Test
    fun `an InterruptedException is captured`() = runTest {
        assertIs<InterruptedException>(suspendCatching<Int> { throw InterruptedException() }.exceptionOrNull())
    }
    //endregion

    //region the caller's own cancellation
    @Test
    fun `a caller cancelled during the block never runs the code after the call`() = runTest {
        var continued = false
        // Undispatched, the child runs to its first suspension before launch returns, so the cancel lands in the block.
        val job = launch(start = CoroutineStart.UNDISPATCHED) {
            suspendCatching { delay(1_000) }
            continued = true
        }

        job.cancelAndJoin()

        assertFalse(continued)
        assertTrue(job.isCancelled)
    }

    @Test
    fun `an outer timeout during the block surfaces from the outer call`() = runTest {
        var continued = false

        assertFailsWith<TimeoutCancellationException> {
            withTimeout(100) {
                suspendCatching { delay(1_000) }
                continued = true
            }
        }

        assertFalse(continued)
    }
    //endregion

    //region a cancellation that is not the caller's
    @Test
    fun `an inner timeout is a failure and the caller stays active`() = runTest {
        val result = suspendCatching { withTimeout(100) { delay(1_000) } }

        assertIs<TimeoutCancellationException>(result.exceptionOrNull())
        assertTrue(isActive)
    }

    @Test
    fun `awaiting a cancelled Deferred is a failure`() = runTest {
        val deferred = CompletableDeferred<Int>().apply { cancel() }

        val result = suspendCatching { deferred.await() }

        assertIs<CancellationException>(result.exceptionOrNull())
        assertTrue(isActive)
    }

    @Test
    fun `a cancellation thrown with nothing cancelled is a failure and the caller carries on`() = runTest {
        val thrown = CancellationException("nothing is cancelled")

        val result = suspendCatching<Int> { throw thrown }

        assertSame(thrown, result.exceptionOrNull())
        assertTrue(isActive)
    }
    //endregion

    //region an Error
    @Test
    fun `an Error propagates`() = runTest {
        val errors = listOf(OutOfMemoryError(), StackOverflowError(), NoClassDefFoundError(), AssertionError())

        errors.forEach { error ->
            assertSame(error, assertFailsWith<Error> { suspendCatching<Int> { throw error } })
        }
    }
    //endregion

    //region a caller cancelled inside its block
    @Test
    fun `a cancelled caller receives the block's failure and is cancelled at its next yield`() = runTest {
        var received: Throwable? = null
        var resumed = false
        // The block cancels its own caller without suspending, so the cancellation shows only at the next yield().
        val job = launch {
            received = suspendCatching<Int> {
                currentCoroutineContext().cancel()
                throw failure
            }.exceptionOrNull()
            yield()
            resumed = true
        }

        job.join()

        assertSame(failure, received)
        assertFalse(resumed)
        assertTrue(job.isCancelled)
    }

    @Test
    fun `a cancelled caller receives the value of a block that finishes`() = runTest {
        var received: Result<Int>? = null
        var resumed = false
        // The block cancels its own caller without suspending, as above.
        val job = launch {
            received = suspendCatching {
                currentCoroutineContext().cancel()
                5
            }
            yield()
            resumed = true
        }

        job.join()

        assertEquals(Result.success(5), received)
        assertFalse(resumed)
        assertTrue(job.isCancelled)
    }

    @Test
    fun `a cancelled caller's own cancellation replaces one its block throws`() = runTest {
        var continued = false
        var cause: Throwable? = null
        // The block cancels its own caller without suspending, then throws a cancellation of its own.
        val job = launch {
            suspendCatching<Int> {
                currentCoroutineContext().cancel(CancellationException("the caller's"))
                throw CancellationException("the block's")
            }
            continued = true
        }
        // Records the cancellation the job completes with.
        job.invokeOnCompletion { cause = it }

        job.join()

        assertFalse(continued)
        assertTrue(job.isCancelled)
        assertEquals("the caller's", cause?.message)
    }
    //endregion

    //region a Result the block returns
    @Test
    fun `a Result the block returns is not flattened`() = runTest {
        val kind = ValueFormatException("a whole number")

        val result: Result<Result<Int>> = suspendCatching { Result.failure(kind) }

        assertNull(result.exceptionOrNull())
        assertSame(kind, result.getOrNull()?.exceptionOrNull())
    }
    //endregion
}
