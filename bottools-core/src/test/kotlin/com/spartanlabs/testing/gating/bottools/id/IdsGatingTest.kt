package com.spartanlabs.testing.gating.bottools.id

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
 * Gating tests - the smoke case of the five ids, each through [IdKind.ALL]: a snowflake with the sign bit set is kept
 * and printed unsigned, and `0` is refused. The component tests hold the rest of their behaviour.
 */
class IdsGatingTest {

    @Test
    fun `a snowflake is accepted, printed unsigned and never zero`() {
        IdKind.ALL.forEach { kind ->
            assertEquals(-1L, kind.valueOf(-1L), kind.typeName)
            assertEquals("18446744073709551615", kind.printed(-1L), kind.typeName)
            assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create(0L) }
        }
    }
}
