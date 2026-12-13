package com.spartanlabs.testing.deterministic.bottools.result

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.result.flatMap
import com.spartanlabs.bottools.result.foldFailure
import com.spartanlabs.bottools.result.recoverFailure
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Deterministic tests - pure input-to-output checks over the three result helpers: what `flatMap`, `foldFailure` and
 * `recoverFailure` give for each value and each expected failure, null and the ends of the `Int` range among them.
 */
class ResultsDeterministicTest {

    private val kind = ValueFormatException("a count")

    @Test
    fun `flatMap maps each success to the result of its step`() {
        assertEquals(Result.success(2), Result.success(1).flatMap { Result.success(it + 1) })
        assertEquals(
            Result.success(2_147_483_648L),
            Result.success(Int.MAX_VALUE).flatMap { Result.success(it.toLong() + 1) },
        )
        assertEquals(Result.success(true), Result.success<Int?>(null).flatMap { Result.success(it == null) })
        assertEquals(Result.success(5), Result.success(Result.success(5)).flatMap { it })
    }

    @Test
    fun `foldFailure maps each value and each kind to its text`() {
        assertEquals("value 0", textOf(Result.success(0)))
        assertEquals("value -2147483648", textOf(Result.success(Int.MIN_VALUE)))
        assertEquals("value null", textOf(Result.success<Int?>(null)))
        assertEquals("The text is not valid: expected a count", textOf(Result.failure<Int>(kind)))
        assertEquals("", textOf(Result.failure<Int>(object : BotToolsException(null) {})))
    }

    @Test
    fun `recoverFailure maps each success and each recovered kind to its value`() {
        assertEquals(Result.success(3), recovered(Result.success(3)))
        assertEquals(Result.success(Int.MIN_VALUE), recovered(Result.success(Int.MIN_VALUE)))
        assertEquals(Result.success(7), recovered(Result.failure<Int>(kind)))
        assertEquals(Result.success(18), recovered(Result.failure<Int>(LongerFormat("an hour of the day"))))
    }

    // The fold every row of its case runs: a value to its text, an expected failure to its message.
    private fun <T> textOf(result: Result<T>): String = result.foldFailure({ "value $it" }, { it.message.orEmpty() })

    // The recovery every row of its case runs: a parse failure to the length of its phrase.
    private fun recovered(result: Result<Int>): Result<Int> =
        result.recoverFailure { e: ValueFormatException -> e.expected.length }
}

/** A kind that refines [ValueFormatException], which a recovery of the base kind takes too. */
private class LongerFormat(expected: String) : ValueFormatException(expected)
