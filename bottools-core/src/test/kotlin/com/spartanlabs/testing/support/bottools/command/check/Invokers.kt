package com.spartanlabs.testing.support.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.access.AccessGrants
import com.spartanlabs.bottools.command.access.AccessRequest
import com.spartanlabs.bottools.command.check.AccessDecision
import com.spartanlabs.bottools.command.check.Denial
import com.spartanlabs.bottools.command.check.Invoker
import com.spartanlabs.bottools.command.check.PersonalValue
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.testing.support.bottools.command.context.HERE
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.fail
//endregion

/** Another person than the one who asks. */
internal val OTHER: UserId = UserId(7)

/** The role a member of the tests holds. */
internal val ROLE: RoleId = RoleId(5)

/** The command every question of the tests is about. */
internal val PATH: CommandPath = CommandPath("movie", "search")

/** The six accesses by a short name: `E`, `M` and `A` are the levels, and `L` after one is a lock. */
internal val ACCESSES: Map<String, Access> = mapOf(
    "E" to Access.Everyone,
    "EL" to Access.Everyone.locked(),
    "M" to Access.Manager,
    "ML" to Access.Manager.locked(),
    "A" to Access.Administrator,
    "AL" to Access.Administrator.locked(),
)

/** Five invokers by what they hold: four members of a server, and one who asks in a direct message. */
internal val INVOKERS: Map<String, Invoker> = mapOf(
    "nothing" to member(),
    "every other" to member(
        *(Permission.entries - setOf(Permission.MANAGE_SERVER, Permission.ADMINISTRATOR)).toTypedArray(),
    ),
    "manage server" to member(Permission.MANAGE_SERVER),
    "administrator" to member(Permission.ADMINISTRATOR),
    "direct message" to inDirectMessage(),
)

/**
 * A member who asks in the server's channel of the tests, with the one role of the tests.
 *
 * @param permissions what the member holds in the server.
 * @return the invoker.
 */
internal fun member(vararg permissions: Permission): Invoker =
    Invoker(INVOKER, HERE, setOf(ROLE), permissions.toSet())

/**
 * The same person in a direct message, with no role and no permission.
 *
 * @return the invoker.
 */
internal fun inDirectMessage(): Invoker =
    Invoker(INVOKER, InvocationLocation.DirectMessage(ChannelId(3)), emptySet(), emptySet())

/**
 * A person's value.
 *
 * @param person whose value it is.
 * @param everywhere whether it holds in every server, and not only in that of the invocation.
 * @param hidden whether others may not read it.
 * @return the value.
 */
internal fun value(person: UserId, everywhere: Boolean = false, hidden: Boolean = false): PersonalValue =
    PersonalValue(person, everywhere, hidden)

/**
 * What the decision came to, in a word or two for a table. Anything but a success or a refusal of the library fails the
 * test.
 *
 * @receiver what the decision returned.
 * @return `passes`; `Manager` or `Administrator` for a level that is not met; the same after `unknown ` for a grant that
 *   could not be checked; `server`; or `own value`. A level that is neither of the two, unlocked, is given by its own
 *   text.
 */
internal fun Result<Unit>.outcome(): String = when (val refusal = exceptionOrNull()) {
    null -> "passes"
    is Denial.LevelNotMet -> word(refusal.level)
    is Denial.GrantUnknown -> "unknown ${word(refusal.level)}"
    is Denial.GuildOnly -> "server"
    is Denial.OwnValueOnly -> "own value"
    else -> fail("neither a pass nor a refusal of the library: $refusal")
}

private fun word(level: Access): String = when (level) {
    Access.Manager -> "Manager"
    Access.Administrator -> "Administrator"
    else -> level.toString()
}

/**
 * Asks who may run [PATH], for each of [ACCESSES] and each of [INVOKERS].
 *
 * @receiver the decision to ask.
 * @return the [outcome] of each, by the name of the access and the name of the invoker.
 */
internal suspend fun AccessDecision.runOutcomes(): Map<Pair<String, String>, String> = buildMap {
    ACCESSES.forEach { (accessName, access) ->
        INVOKERS.forEach { (invokerName, invoker) ->
            put(accessName to invokerName, mayRun(PATH, access, invoker).outcome())
        }
    }
}

/**
 * Grants that keep what they are asked.
 *
 * @param answer what they answer to every request.
 */
@OptIn(ExperimentalBotToolsApi::class)
internal class RecordingGrants(private val answer: Result<Boolean>) : AccessGrants {

    /** Every request so far, in the order they were asked. */
    val asked: MutableList<AccessRequest> = mutableListOf()

    override suspend fun isGranted(request: AccessRequest): Result<Boolean> {
        asked += request
        return answer
    }
}
