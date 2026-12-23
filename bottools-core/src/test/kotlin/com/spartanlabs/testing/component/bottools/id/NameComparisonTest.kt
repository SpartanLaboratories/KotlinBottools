package com.spartanlabs.testing.component.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.id.NameKind
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
//endregion

/**
 * Component tests - the order, equality and print of the seven names, each through [NameKind.ALL]: `compareTo` is the
 * texts' own comparison, equality and the hash follow the text within one type only, a list sorts as its texts sort,
 * and `toString()` is the text alone.
 */
class NameComparisonTest {

    // Smaller, equal, greater, and a prefix of the other in each order.
    private val pairs = listOf(
        "a" to "b",
        "dota2" to "dota2",
        "steam" to "dota2",
        "dota2" to "dota2.matches",
        "dota2.matches" to "dota2",
    )

    @Test
    fun `compareTo is the texts' own comparison`() {
        NameKind.ALL.forEach { kind ->
            pairs.forEach { (first, second) ->
                assertEquals(first.compareTo(second), kind.compare(first, second), "$kind of $first and $second")
            }
        }
    }

    @Test
    fun `equality and the hash follow the text`() {
        NameKind.ALL.forEach { kind ->
            assertEquals(kind.create("dota2"), kind.create("dota2"), kind.typeName)
            assertEquals(kind.create("dota2").hashCode(), kind.create("dota2").hashCode(), kind.typeName)
            assertEquals("dota2".hashCode(), kind.create("dota2").hashCode(), kind.typeName)
            assertNotEquals(kind.create("dota2"), kind.create("dota2.matches"), kind.typeName)
        }
    }

    @Test
    fun `a name never equals a name of another type with the same text`() {
        NameKind.ALL.forEach { kind ->
            NameKind.ALL.filter { it !== kind }.forEach { other ->
                assertNotEquals(kind.create("dota2"), other.create("dota2"), "$kind and $other")
            }
        }
    }

    @Test
    fun `a list of names sorts as its texts sort`() {
        val texts = listOf("steam", "dota2.matches", "a_b", "dota2", "a1", "a.b", "ab", "b", "a")

        NameKind.ALL.forEach { kind ->
            assertEquals(texts.sorted(), texts.sortedWith(kind.compare), kind.typeName)
        }
    }

    @Test
    fun `toString is the text alone`() {
        NameKind.ALL.forEach { kind ->
            listOf("a", "dota2.matches", "reactionroles.default_role").forEach { text ->
                assertEquals(text, kind.printed(text), "$kind of $text")
            }
        }
    }
}
