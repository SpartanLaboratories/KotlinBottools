package com.spartanlabs.testing.gating.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.testing.support.bottools.id.NameKind
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertTrue
//endregion

/**
 * Gating tests - the smoke case of the seven names, each through [NameKind.ALL]: a name is built, read back by `parse`,
 * ordered, and refused outside the grammar by both ways in. The component tests hold the rest of their behaviour.
 */
class NamesGatingTest {

    @Test
    fun `a name is built, parsed back, ordered and refused outside the grammar`() {
        NameKind.ALL.forEach { kind ->
            val name = kind.create("dota2.matches")

            assertEquals("dota2.matches", name.toString(), kind.typeName)
            assertEquals(Result.success(name), kind.parse("dota2.matches"), kind.typeName)
            assertTrue(kind.compare("a", "b") < 0, kind.typeName)
            assertIs<ValueFormatException>(kind.parse("Dota2").exceptionOrNull(), kind.typeName)
            assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create("Dota2") }
        }
    }
}
