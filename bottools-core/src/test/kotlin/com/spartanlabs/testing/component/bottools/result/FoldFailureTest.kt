package com.spartanlabs.testing.component.bottools.result

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.result.foldFailure
import com.spartanlabs.bottools.result.suspendCatching
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.CoroutineExceptionHandler
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.supervisorScope
import kotlinx.coroutines.withTimeout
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
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Component tests - [foldFailure] in isolation: a success goes to `onSuccess`, an expected failure reaches `onFailure`
 * as the same [BotToolsException] instance, a captured `CancellationException` is thrown wrapped in an
 * `IllegalStateException`, any other failure is rethrown as the same instance, neither callback running on either path,
 * and an exception thrown by a callback propagates; a timeout captured by `suspendCatching` fails the coroutine that
 * folds it.
 */
class FoldFailureTest {

    private val kind = ValueFormatException("a whole number")
    private val foreign = IllegalStateException("not an expected failure")
    private val wrapMessage =
        "A captured CancellationException reached foldFailure as a failure; map it to a failure kind instead."

    @Test
    fun `onSuccess runs on a success`() =
        assertEquals("value 3", Result.success(3).foldFailure({ "value $it" }, { "failure" }))

    @Test
    fun `onFailure receives the same failure instance`() =
        assertSame(kind, Result.failure<Int>(kind).foldFailure({ null }, { it }))

    @Test
    fun `a foreign exception is rethrown as the same instance and neither callback runs`() {
        var ran = false

        val thrown = assertFailsWith<IllegalStateException> {
            Result.failure<Int>(foreign).foldFailure({ ran = true }, { ran = true })
        }

        assertSame(foreign, thrown)
        assertFalse(ran)
    }

    @Test
    fun `a foreign Error is rethrown as the same instance and neither callback runs`() {
        val error = Error("not an expected failure")
        var ran = false

        val thrown = assertFailsWith<Error> {
            Result.failure<Int>(error).foldFailure({ ran = true }, { ran = true })
        }

        assertSame(error, thrown)
        assertFalse(ran)
    }

    @Test
    fun `an exception from onSuccess propagates`() {
        val thrown = assertFailsWith<IllegalStateException> {
            Result.success(3).foldFailure({ throw foreign }, { "failure" })
        }

        assertSame(foreign, thrown)
    }

    @Test
    fun `an exception from onFailure propagates`() {
        val thrown = assertFailsWith<IllegalStateException> {
            Result.failure<Int>(kind).foldFailure({ "value $it" }, { throw foreign })
        }

        assertSame(foreign, thrown)
    }

    @Test
    fun `a captured cancellation is thrown wrapped in an IllegalStateException and neither callback runs`() {
        val captured = CancellationException("captured")
        var ran = false

        val thrown = assertFailsWith<IllegalStateException> {
            Result.failure<Int>(captured).foldFailure({ ran = true }, { ran = true })
        }

        assertIsNot<CancellationException>(thrown)
        assertSame(captured, thrown.cause)
        assertEquals(wrapMessage, thrown.message)
        assertFalse(ran)
    }

    @Test
    fun `a timeout captured by suspendCatching fails the coroutine that folds it instead of ending it`() = runTest {
        var failure: Throwable? = null
        var continued = false

        // The handler is where the launched coroutine's failure is observed; the supervisor keeps that failure from
        // cancelling the test's scope.
        supervisorScope {
            launch(CoroutineExceptionHandler { _, e -> failure = e }) {
                suspendCatching { withTimeout(10) { delay(1_000) } }.foldFailure({ 1 }, { 0 })
                continued = true
            }
        }

        val thrown = assertIs<IllegalStateException>(failure)
        assertIsNot<CancellationException>(thrown)
        assertIs<TimeoutCancellationException>(thrown.cause)
        assertFalse(continued)
    }
}
