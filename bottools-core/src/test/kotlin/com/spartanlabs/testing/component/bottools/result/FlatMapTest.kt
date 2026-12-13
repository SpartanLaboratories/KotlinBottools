package com.spartanlabs.testing.component.bottools.result

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.result.flatMap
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
 * Component tests - [flatMap] in isolation: a success runs the next step and chains again, the next step's failure is
 * returned, a failure of any type skips the next step and comes back as the same instance, and an exception thrown by
 * the next step propagates.
 */
class FlatMapTest {

    private val kind = ValueFormatException("a whole number")
    private val foreign = IllegalStateException("not an expected failure")

    @Test
    fun `a success chains into the next step`() =
        assertEquals(3, Result.success(2).flatMap { Result.success(it + 1) }.getOrNull())

    @Test
    fun `a second chain works on the result of the first`() {
        val chained = Result.success(2)
            .flatMap { Result.success(it + 1) }
            .flatMap { Result.success("count $it") }

        assertEquals("count 3", chained.getOrNull())
    }

    @Test
    fun `the failure of the next step is returned`() =
        assertSame(kind, Result.success(2).flatMap { Result.failure<Int>(kind) }.exceptionOrNull())

    @Test
    fun `an expected failure skips the next step and is returned as the same instance`() {
        var ran = false

        val result = Result.failure<Int>(kind).flatMap { ran = true; Result.success(it + 1) }

        assertSame(kind, result.exceptionOrNull())
        assertFalse(ran)
    }

    @Test
    fun `a foreign failure skips the next step and is returned as the same instance`() {
        var ran = false

        val result = Result.failure<Int>(foreign).flatMap { ran = true; Result.success(it + 1) }

        assertSame(foreign, result.exceptionOrNull())
        assertFalse(ran)
    }

    @Test
    fun `an exception from the next step propagates`() {
        val thrown = assertFailsWith<IllegalStateException> {
            Result.success(2).flatMap<Int, Int> { throw foreign }
        }

        assertSame(foreign, thrown)
    }
}
