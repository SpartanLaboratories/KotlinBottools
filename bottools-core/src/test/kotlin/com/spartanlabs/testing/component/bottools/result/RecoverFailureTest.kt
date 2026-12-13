package com.spartanlabs.testing.component.bottools.result

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.result.recoverFailure
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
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
 * Component tests - [recoverFailure] in isolation: a failure of the named kind, or of a subclass of it, becomes a
 * success; any other failure, a foreign one included, passes through as the same instance and is never rethrown; a
 * success is kept without running the transform; naming [BotToolsException] recovers every kind; and an exception
 * thrown by the transform propagates.
 */
class RecoverFailureTest {

    private val kind = ValueFormatException("a whole number")
    private val refined = object : ValueFormatException("a date") {}
    private val otherKind = object : BotToolsException("another kind") {}
    private val foreign = IllegalStateException("not an expected failure")

    @Test
    fun `a failure of the named kind is recovered`() =
        assertEquals(1, Result.failure<Int>(kind).recoverFailure { _: ValueFormatException -> 1 }.getOrNull())

    @Test
    fun `the transform receives the same failure instance`() {
        var received: ValueFormatException? = null

        Result.failure<Int>(kind).recoverFailure { e: ValueFormatException -> received = e; 1 }

        assertSame(kind, received)
    }

    @Test
    fun `a subclass of the named kind is recovered`() =
        assertEquals(1, Result.failure<Int>(refined).recoverFailure { _: ValueFormatException -> 1 }.getOrNull())

    @Test
    fun `another kind passes through as the same instance`() =
        assertSame(
            otherKind,
            Result.failure<Int>(otherKind).recoverFailure { _: ValueFormatException -> 1 }.exceptionOrNull(),
        )

    @Test
    fun `a foreign failure passes through as a value`() =
        assertSame(
            foreign,
            Result.failure<Int>(foreign).recoverFailure { _: ValueFormatException -> 1 }.exceptionOrNull(),
        )

    @Test
    fun `a captured cancellation passes through as a value`() {
        val captured = CancellationException("captured")

        assertSame(
            captured,
            Result.failure<Int>(captured).recoverFailure { _: ValueFormatException -> 1 }.exceptionOrNull(),
        )
    }

    @Test
    fun `a success is kept and the transform does not run`() {
        var ran = false

        val result = Result.success(3).recoverFailure { _: ValueFormatException -> ran = true; 1 }

        assertEquals(3, result.getOrNull())
        assertFalse(ran)
    }

    @Test
    fun `naming BotToolsException recovers any kind`() {
        listOf(kind, refined, otherKind).forEach { failure ->
            assertEquals(1, Result.failure<Int>(failure).recoverFailure { _: BotToolsException -> 1 }.getOrNull())
        }
    }

    @Test
    fun `an exception from the transform propagates`() {
        val thrown = assertFailsWith<IllegalStateException> {
            Result.failure<Int>(kind).recoverFailure { _: ValueFormatException -> throw foreign }
        }

        assertSame(foreign, thrown)
    }
}
