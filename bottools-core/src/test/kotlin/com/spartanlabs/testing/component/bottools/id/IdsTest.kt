package com.spartanlabs.testing.component.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.id.IdKind
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Modifier
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotEquals
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the five ids, each through [IdKind.ALL]: an id refuses `0` with a constant message naming its type,
 * keeps every other `Long` unchanged, prints it unsigned, is equal by its `Long` within its own type only, and is a
 * final value class with no companion, no `parse` and no natural order.
 */
class IdsTest {

    private val accepted = listOf(1L, Long.MAX_VALUE, -1L, Long.MIN_VALUE)

    @Test
    fun `zero throws IllegalArgumentException with a constant message naming the type`() {
        IdKind.ALL.forEach { kind ->
            val thrown = assertFailsWith<IllegalArgumentException>(kind.typeName) { kind.create(0L) }

            assertEquals("A ${kind.typeName} is never 0", thrown.message)
        }
    }

    @Test
    fun `every other Long is accepted and value returns it unchanged`() {
        IdKind.ALL.forEach { kind ->
            accepted.forEach { value -> assertEquals(value, kind.valueOf(value), "$kind of $value") }
        }
    }

    @Test
    fun `minus one prints as the unsigned decimal`() {
        IdKind.ALL.forEach { kind -> assertEquals("18446744073709551615", kind.printed(-1L), kind.typeName) }
    }

    @Test
    fun `two ids of one type are equal by their Long`() {
        IdKind.ALL.forEach { kind ->
            accepted.forEach { value ->
                val first = kind.create(value)
                val second = kind.create(value)

                assertEquals(first, second, "$kind of $value")
                assertEquals(first.hashCode(), second.hashCode(), "$kind of $value")
            }
            assertNotEquals(kind.create(1L), kind.create(2L), kind.typeName)
            assertNotEquals(kind.create(-1L), kind.create(1L), kind.typeName)
        }
    }

    @Test
    fun `an id never equals an id of another type with the same Long`() {
        IdKind.ALL.forEach { kind ->
            IdKind.ALL.filter { it !== kind }.forEach { other ->
                assertNotEquals(kind.create(42L), other.create(42L), "$kind and $other")
            }
        }
    }

    @Test
    fun `each id is a final value class with no companion, no parse and no natural order`() {
        IdKind.ALL.forEach { kind ->
            val type = kind.type

            assertTrue(Modifier.isFinal(type.modifiers), "$kind is final")
            // box-impl is the static boxing method the compiler generates for a value class.
            assertTrue(
                type.declaredMethods.any { it.name == "box-impl" && Modifier.isStatic(it.modifiers) },
                "$kind is a value class",
            )
            // A companion object compiles to a static field and a nested class, both named Companion.
            assertTrue(type.declaredFields.none { it.name == "Companion" }, "$kind has no Companion field")
            assertTrue(type.declaredClasses.none { it.simpleName == "Companion" }, "$kind has no Companion class")
            assertTrue(type.methods.none { it.name.startsWith("parse") }, "$kind has no parse")
            assertFalse(Comparable::class.java.isAssignableFrom(type), "$kind is not Comparable")
        }
    }
}
