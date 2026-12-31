package com.spartanlabs.testing.component.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.access.AccessGrants
import com.spartanlabs.bottools.command.access.AccessRequest
import com.spartanlabs.bottools.command.check.AccessDecision
import com.spartanlabs.bottools.command.check.Denial
import com.spartanlabs.testing.support.bottools.command.check.ACCESSES
import com.spartanlabs.testing.support.bottools.command.check.INVOKERS
import com.spartanlabs.testing.support.bottools.command.check.OTHER
import com.spartanlabs.testing.support.bottools.command.check.PATH
import com.spartanlabs.testing.support.bottools.command.check.ROLE
import com.spartanlabs.testing.support.bottools.command.check.RecordingGrants
import com.spartanlabs.testing.support.bottools.command.check.member
import com.spartanlabs.testing.support.bottools.command.check.outcome
import com.spartanlabs.testing.support.bottools.command.check.runOutcomes
import com.spartanlabs.testing.support.bottools.command.check.value
import com.spartanlabs.testing.support.bottools.command.context.HERE
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.awaitCancellation
import kotlinx.coroutines.cancelAndJoin
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeout
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertSame
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest
//endregion

/** Component tests - the decision with implementations of the grants: what each can change, and what it is asked. */
@OptIn(ExperimentalBotToolsApi::class)
class AccessDecisionTest {

    private val failure = IOException("the store is closed")
    private val byDefault = AccessDecision(AccessGrants.None)
    private val grantingAll = AccessDecision { Result.success(true) }
    private val failing = AccessDecision { Result.failure(failure) }

    // The cells of the table in which the grants are asked, each an access and an invoker, in the table's order.
    private val askedCells = listOf(
        "M" to "nothing",
        "M" to "every other",
        "A" to "nothing",
        "A" to "every other",
        "A" to "manage server",
    )

    //region What an implementation can change
    @Test
    fun `an implementation that refuses everything answers as the default does`() = runTest {
        val refusingAll = AccessDecision { Result.success(false) }

        assertEquals(byDefault.runOutcomes(), refusingAll.runOutcomes())
    }

    @Test
    fun `an implementation that grants everything changes the five cells in which it is asked`() = runTest {
        assertEquals(byDefault.runOutcomes() + askedCells.associateWith { "passes" }, grantingAll.runOutcomes())
    }

    @Test
    fun `an implementation that fails turns the same five cells into a grant that could not be checked`() = runTest {
        val unknown = askedCells.associateWith { (access, _) ->
            if (access == "M") "unknown Manager" else "unknown Administrator"
        }

        assertEquals(byDefault.runOutcomes() + unknown, failing.runOutcomes())
        askedCells.forEach { (access, invoker) ->
            val refused = failing.mayRun(PATH, ACCESSES.getValue(access), INVOKERS.getValue(invoker))

            assertSame(failure, refused.exceptionOrNull()?.cause, "$access by $invoker")
        }
    }
    //endregion

    //region An implementation that cannot answer
    @Test
    fun `an implementation that throws counts as one that fails`() = runTest {
        val throwing = AccessDecision { throw failure }

        assertSame(failure, throwing.refusalOfAMember().cause)
    }

    @Test
    fun `a cancellation that the implementation returns as a failure is a failure`() = runTest {
        val captured = CancellationException("nothing is cancelled")
        val returning = AccessDecision { Result.failure(captured) }

        assertSame(captured, returning.refusalOfAMember().cause)
        // The caller was not cancelled: the cancellation was the implementation's own.
        assertTrue(isActive)
    }

    @Test
    fun `a time limit of the implementation's own that runs out is a failure`() = runTest {
        val limited = AccessDecision {
            // The delay outlasts the limit, so the limit runs out first.
            withTimeout(100) {
                delay(1_000)
                Result.success(true)
            }
        }

        assertIs<TimeoutCancellationException>(limited.refusalOfAMember().cause)
        // The caller was not cancelled: the cancellation was the implementation's own.
        assertTrue(isActive)
    }

    @Test
    fun `the caller's own cancellation passes through`() = runTest {
        var returned = false
        val waiting = AccessDecision { awaitCancellation() }
        // Undispatched, the child waits inside the grants before launch returns, so the cancel lands there.
        val job = launch(start = CoroutineStart.UNDISPATCHED) {
            waiting.mayRun(PATH, Access.Manager, member())
            returned = true
        }

        job.cancelAndJoin()

        assertFalse(returned)
        assertTrue(job.isCancelled)
    }

    @Test
    fun `an Error that the implementation throws passes through`() = runTest {
        val error = NoClassDefFoundError()
        val throwing = AccessDecision { throw error }

        assertSame(error, assertFailsWith<Error> { throwing.mayRun(PATH, Access.Manager, member()) })
    }

    @Test
    fun `an Error that the implementation returns as a failure passes through`() = runTest {
        val error = NoClassDefFoundError()
        val returning = AccessDecision { Result.failure(error) }

        assertSame(error, assertFailsWith<Error> { returning.mayRun(PATH, Access.Manager, member()) })
    }
    //endregion

    //region What an implementation is asked
    @Test
    fun `the grants are asked about nobody else`() = runTest {
        val grants = RecordingGrants(Result.success(false))

        AccessDecision(grants).runOutcomes()

        val expected = askedCells.map { (access, invoker) ->
            val permissions = INVOKERS.getValue(invoker).permissions
            AccessRequest(PATH, ACCESSES.getValue(access), HERE, INVOKER, setOf(ROLE), permissions)
        }
        assertEquals(expected, grants.asked)
    }

    @Test
    fun `a request about a command carries the command, the place and the member`() = runTest {
        val grants = RecordingGrants(Result.success(true))

        AccessDecision(grants).mayRun(PATH, Access.Manager, member(Permission.MESSAGE_SEND))

        val expected =
            AccessRequest(PATH, Access.Manager, HERE, INVOKER, setOf(ROLE), setOf(Permission.MESSAGE_SEND), null)
        assertEquals(listOf(expected), grants.asked)
    }

    @Test
    fun `a request about another person's value asks for Administrator and names the person`() = runTest {
        val grants = RecordingGrants(Result.success(true))
        val decision = AccessDecision(grants)
        val manager = member(Permission.MANAGE_SERVER)

        decision.mayChange(PATH, Access.Manager, manager, value(OTHER))
        decision.mayRead(PATH, Access.Manager, manager, value(OTHER, hidden = true))

        val expected = AccessRequest(
            PATH,
            Access.Administrator,
            HERE,
            INVOKER,
            setOf(ROLE),
            setOf(Permission.MANAGE_SERVER),
            valueOwner = OTHER,
        )
        assertEquals(List(2) { expected }, grants.asked)
    }
    //endregion

    //region Another person's value
    @Test
    fun `with everything granted, another member's value changes on an unlocked command and not on a locked one`() =
        runTest {
            val granted = ACCESSES.mapValues { (_, access) ->
                grantingAll.mayChange(PATH, access, member(), value(OTHER)).outcome()
            }
            val unchecked = listOf("E", "M", "A").map { access ->
                failing.mayChange(PATH, ACCESSES.getValue(access), member(), value(OTHER)).outcome()
            }

            assertEquals(
                mapOf(
                    "E" to "passes",
                    "EL" to "Administrator",
                    "M" to "passes",
                    "ML" to "Administrator",
                    "A" to "passes",
                    "AL" to "Administrator",
                ),
                granted,
            )
            assertEquals(List(3) { "unknown Administrator" }, unchecked)
        }

    @Test
    fun `a value that holds in every server is never asked about`() = runTest {
        val grants = RecordingGrants(Result.success(true))
        val decision = AccessDecision(grants)
        val hidden = value(OTHER, everywhere = true, hidden = true)

        listOf(member(), member(Permission.ADMINISTRATOR)).forEach { invoker ->
            assertEquals("own value", decision.mayChange(PATH, Access.Manager, invoker, hidden).outcome())
            assertEquals("own value", decision.mayRead(PATH, Access.Manager, invoker, hidden).outcome())
        }
        assertEquals(emptyList(), grants.asked)
    }
    //endregion

    private suspend fun AccessDecision.refusalOfAMember(): Denial.GrantUnknown =
        assertIs<Denial.GrantUnknown>(mayRun(PATH, Access.Manager, member()).exceptionOrNull())
}
