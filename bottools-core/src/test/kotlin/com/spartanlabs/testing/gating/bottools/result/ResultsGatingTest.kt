package com.spartanlabs.testing.gating.bottools.result

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.result.flatMap
import com.spartanlabs.bottools.result.foldFailure
import com.spartanlabs.bottools.result.recoverFailure
import com.spartanlabs.bottools.result.suspendCatching
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlinx.coroutines.test.runTest
//endregion

/**
 * Gating tests - the smoke case of the result functions: `suspendCatching`, `flatMap`, `recoverFailure` and
 * `foldFailure` chain a value through to the end, and recover an expected failure on the way. The component tests hold
 * the rest of each function's behaviour.
 */
class ResultsGatingTest {

    @Test
    fun `the four functions chain a value through and recover an expected failure`() = runTest {
        val chained = suspendCatching { 2 }.flatMap { Result.success(it + 1) }.foldFailure({ it }, { -1 })
        val recovered = suspendCatching<Int> { throw ValueFormatException("a whole number") }
            .recoverFailure { _: ValueFormatException -> 7 }
            .foldFailure({ it }, { -1 })

        assertEquals(3, chained)
        assertEquals(7, recovered)
    }
}
