package com.spartanlabs.testing.deterministic.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.access.AccessGrants
import com.spartanlabs.bottools.command.check.AccessDecision
import com.spartanlabs.testing.support.bottools.command.check.runOutcomes
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlinx.coroutines.test.runTest
//endregion

/** Deterministic tests - who may run a command with the default grants. */
@OptIn(ExperimentalBotToolsApi::class)
class AccessDecisionDeterministicTest {

    private val invokers = listOf("nothing", "every other", "manage server", "administrator", "direct message")

    // E, M and A are the three levels, and L is a locked one. The columns stand in the order of `invokers`.
    private val table = mapOf(
        "E" to listOf("passes", "passes", "passes", "passes", "passes"),
        "EL" to listOf("passes", "passes", "passes", "passes", "passes"),
        "M" to listOf("Manager", "Manager", "passes", "passes", "server"),
        "ML" to listOf("Manager", "Manager", "passes", "passes", "server"),
        "A" to listOf("Administrator", "Administrator", "Administrator", "passes", "server"),
        "AL" to listOf("Administrator", "Administrator", "Administrator", "passes", "server"),
    )

    @Test
    fun `every access meets every invoker as the table says`() = runTest {
        val expected = table.flatMap { (access, outcomes) ->
            invokers.zip(outcomes) { invoker, outcome -> (access to invoker) to outcome }
        }.toMap()

        assertEquals(expected, AccessDecision(AccessGrants.None).runOutcomes())
    }
}
