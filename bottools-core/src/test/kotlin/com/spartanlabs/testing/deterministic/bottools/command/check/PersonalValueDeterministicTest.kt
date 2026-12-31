package com.spartanlabs.testing.deterministic.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.access.AccessGrants
import com.spartanlabs.bottools.command.check.AccessDecision
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.testing.support.bottools.command.check.ACCESSES
import com.spartanlabs.testing.support.bottools.command.check.INVOKERS
import com.spartanlabs.testing.support.bottools.command.check.OTHER
import com.spartanlabs.testing.support.bottools.command.check.PATH
import com.spartanlabs.testing.support.bottools.command.check.outcome
import com.spartanlabs.testing.support.bottools.command.check.value
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlinx.coroutines.test.runTest
//endregion

/** Deterministic tests - who may read and change another person's value with the default grants. */
@OptIn(ExperimentalBotToolsApi::class)
class PersonalValueDeterministicTest {

    private val decision = AccessDecision(AccessGrants.None)
    private val allPass = Outcomes(shownRead = "passes", hiddenRead = "passes", change = "passes")

    @Test
    fun `a person reads and changes their own value`() = runTest {
        listOf("nothing", "administrator").forEach { invoker ->
            assertOutcomes(allPass, invoker, INVOKER, everywhere = false)
            assertOutcomes(allPass, invoker, INVOKER, everywhere = true)
        }
        assertOutcomes(allPass, "direct message", INVOKER, everywhere = true)
    }

    @Test
    fun `an administrator reads and changes another member's value of this server`() = runTest {
        assertOutcomes(allPass, "administrator", OTHER, everywhere = false)
    }

    @Test
    fun `another member reads a shown value of this server, and is held to Administrator for the rest`() = runTest {
        val expected = Outcomes(shownRead = "passes", hiddenRead = "Administrator", change = "Administrator")

        listOf("nothing", "every other", "manage server").forEach { invoker ->
            assertOutcomes(expected, invoker, OTHER, everywhere = false)
        }
    }

    @Test
    fun `a value that holds in every server is changed by its person alone`() = runTest {
        val expected = Outcomes(shownRead = "passes", hiddenRead = "own value", change = "own value")

        listOf("nothing", "administrator", "direct message").forEach { invoker ->
            assertOutcomes(expected, invoker, OTHER, everywhere = true)
        }
    }

    @Test
    fun `a value of a server is refused in a direct message, whoever asks`() = runTest {
        val expected = Outcomes(shownRead = "server", hiddenRead = "server", change = "server")

        listOf(INVOKER, OTHER).forEach { person ->
            assertOutcomes(expected, "direct message", person, everywhere = false)
        }
    }

    // The answer is the same whatever the command's own access is, and a change does not ask whether a value is hidden.
    private suspend fun assertOutcomes(expected: Outcomes, invokerName: String, person: UserId, everywhere: Boolean) {
        val invoker = INVOKERS.getValue(invokerName)
        val shown = value(person, everywhere)
        val hidden = value(person, everywhere, hidden = true)

        ACCESSES.forEach { (accessName, access) ->
            val asked = "$accessName by $invokerName, value of $person, everywhere: $everywhere"
            val changes = listOf(shown, hidden).map { decision.mayChange(PATH, access, invoker, it).outcome() }

            assertEquals(expected.shownRead, decision.mayRead(PATH, access, invoker, shown).outcome(), asked)
            assertEquals(expected.hiddenRead, decision.mayRead(PATH, access, invoker, hidden).outcome(), asked)
            assertEquals(List(2) { expected.change }, changes, asked)
        }
    }

    private class Outcomes(val shownRead: String, val hiddenRead: String, val change: String)
}
