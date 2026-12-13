package com.spartanlabs.testing.component.bottools.result

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.result.foldFailure
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertSame
//endregion

/**
 * Component tests - [foldFailure] in isolation: a success goes to `onSuccess`, an expected failure reaches `onFailure`
 * as the same [BotToolsException] instance, any other failure is rethrown as the same instance with neither callback
 * run, and an exception thrown by a callback propagates.
 */
class FoldFailureTest {

    private val kind = ValueFormatException("a whole number")
    private val foreign = IllegalStateException("not an expected failure")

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
}
