package com.spartanlabs.testing.deterministic.bottools.command.access

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.access.AccessLevel
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/** Deterministic tests - how two accesses combine. */
class AccessCombinationDeterministicTest {

    // E, M and A are the three levels, and L is a locked one.
    private val accesses = mapOf(
        "E" to Access.Everyone,
        "EL" to Access.Everyone.locked(),
        "M" to Access.Manager,
        "ML" to Access.Manager.locked(),
        "A" to Access.Administrator,
        "AL" to Access.Administrator.locked(),
    )

    // Each row combines its access with those of the columns, which stand in the order of `accesses`.
    private val table = mapOf(
        "E" to listOf("E", "EL", "M", "ML", "A", "AL"),
        "EL" to listOf("EL", "EL", "ML", "ML", "AL", "AL"),
        "M" to listOf("M", "ML", "M", "ML", "A", "AL"),
        "ML" to listOf("ML", "ML", "ML", "ML", "AL", "AL"),
        "A" to listOf("A", "AL", "A", "AL", "A", "AL"),
        "AL" to listOf("AL", "AL", "AL", "AL", "AL", "AL"),
    )

    @Test
    fun `every ordered pair combines into the stricter level, locked when either is`() {
        table.forEach { (row, results) ->
            accesses.keys.zip(results).forEach { (column, result) ->
                assertEquals(
                    accesses.getValue(result),
                    accesses.getValue(row).combinedWith(accesses.getValue(column)),
                    "$row with $column",
                )
            }
        }
    }

    @Test
    fun `combining leaves both accesses as they were`() {
        val asMade = listOf(
            AccessLevel.EVERYONE to false,
            AccessLevel.EVERYONE to true,
            AccessLevel.MANAGER to false,
            AccessLevel.MANAGER to true,
            AccessLevel.ADMINISTRATOR to false,
            AccessLevel.ADMINISTRATOR to true,
        )

        accesses.values.forEach { first -> accesses.values.forEach { second -> first.combinedWith(second) } }

        assertEquals(asMade, accesses.values.map { it.level to it.isLocked })
    }
}
