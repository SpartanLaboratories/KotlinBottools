package com.spartanlabs.testing.deterministic.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.id.IdKind
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/**
 * Deterministic tests - the five ids, each through [IdKind.ALL]: the literal each `Long` prints as, the `Long` read back
 * for each accepted value, and the literal message `0` is refused with.
 */
class IdsDeterministicTest {

    @Test
    fun `the print table`() {
        IdKind.ALL.forEach { kind ->
            assertEquals("1", kind.printed(1L), kind.typeName)
            assertEquals("42", kind.printed(42L), kind.typeName)
            // A real snowflake.
            assertEquals("175928847299117063", kind.printed(175928847299117063L), kind.typeName)
            assertEquals("9223372036854775807", kind.printed(Long.MAX_VALUE), kind.typeName)
            // A negative Long prints unsigned: the sign bit alone is 2^63, and -1 and -2 are 2^64 - 1 and 2^64 - 2.
            assertEquals("9223372036854775808", kind.printed(Long.MIN_VALUE), kind.typeName)
            assertEquals("18446744073709551615", kind.printed(-1L), kind.typeName)
            assertEquals("18446744073709551614", kind.printed(-2L), kind.typeName)
        }
    }

    @Test
    fun `the acceptance table`() {
        IdKind.ALL.forEach { kind ->
            assertEquals(1L, kind.valueOf(1L), kind.typeName)
            assertEquals(-1L, kind.valueOf(-1L), kind.typeName)
            assertEquals(Long.MAX_VALUE, kind.valueOf(Long.MAX_VALUE), kind.typeName)
            assertEquals(Long.MIN_VALUE, kind.valueOf(Long.MIN_VALUE), kind.typeName)
        }
    }

    @Test
    fun `the rejection table`() {
        IdKind.ALL.forEach { kind ->
            val fromInt = assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create(0) }
            val fromLong = assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create(0L) }

            assertEquals("A ${kind.typeName} is never 0", fromInt.message)
            assertEquals("A ${kind.typeName} is never 0", fromLong.message)
        }
    }
}
