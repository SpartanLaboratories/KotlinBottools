package com.spartanlabs.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.access.AccessGrants
import com.spartanlabs.bottools.command.access.AccessRequest
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.result.suspendCatching
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
//endregion

/**
 * A value that belongs to a person. It holds in the server the command was invoked in, or in every server.
 *
 * @property person whose value it is.
 * @property holdsEverywhere whether it holds in every server, and not only in that of the invocation.
 * @property isHidden whether others may not read it.
 */
internal class PersonalValue(val person: UserId, val holdsEverywhere: Boolean, val isHidden: Boolean)

/**
 * The one place that decides who may run a command, and who may act on another person's value.
 *
 * Nothing is logged and nothing is sent to Discord. It can be asked from any thread.
 *
 * ```mermaid
 * sequenceDiagram
 *     participant C as Caller
 *     participant D as AccessDecision
 *     participant G as AccessGrants
 *     C->>D: mayRun, mayRead or mayChange
 *     alt the access, the place, the value or the permissions decide
 *         D-->>C: a success or a Denial
 *     else only a grant can let the member in
 *         D->>G: isGranted(request)
 *         alt true
 *             D-->>C: a success
 *         else false
 *             D-->>C: LevelNotMet
 *         else an exception, returned or thrown
 *             D-->>C: GrantUnknown, with it as the cause
 *         else the caller's cancellation, or an Error
 *             D--xC: thrown on
 *         end
 *     end
 * ```
 *
 * @param grants what a server has granted, asked where the member's own permissions do not decide.
 */
@OptIn(ExperimentalBotToolsApi::class)
internal class AccessDecision(private val grants: AccessGrants) {

    /**
     * Whether the invoker may run a command. The first line that applies holds:
     *
     * 1. everyone may run it, locked or not: passes, anywhere;
     * 2. the place is not a server's channel: [Denial.GuildOnly];
     * 3. the invoker holds Administrator: passes;
     * 4. the invoker holds the level's permission: passes;
     * 5. the access is locked: [Denial.LevelNotMet];
     * 6. the grants are asked: a yes passes, a no is [Denial.LevelNotMet], and an exception, returned as a
     *    failure or thrown, is [Denial.GrantUnknown] with that exception as its cause.
     *
     * An `Error` of the grants, thrown or held in a returned failure, is no refusal and passes through.
     *
     * @param path the canonical path of the command.
     * @param access the command's access, combined with those of the groups above it.
     * @param invoker who asks, and from where.
     * @return a success, or a failure with a [Denial].
     * @throws kotlin.coroutines.cancellation.CancellationException the caller's own.
     */
    suspend fun mayRun(path: CommandPath, access: Access, invoker: Invoker): Result<Unit> =
        decide(path, access, invoker, valueOwner = null)

    /**
     * Whether the invoker may read a person's value through a command they may run. The command's own level is not asked
     * again. It is settled before the value is read, so a refusal does not show whether there is one.
     *
     * A value that is not hidden passes, save one of a server asked for outside a server, which is [Denial.GuildOnly].
     * A hidden one is decided as [mayChange] decides.
     *
     * @param path the canonical path of the command.
     * @param access the command's access, combined with those of the groups above it.
     * @param invoker who asks, and from where.
     * @param value whose value it is, where it holds, and whether it is hidden.
     * @return a success, or a failure with a [Denial].
     * @throws kotlin.coroutines.cancellation.CancellationException the caller's own.
     */
    suspend fun mayRead(path: CommandPath, access: Access, invoker: Invoker, value: PersonalValue): Result<Unit> =
        if (!value.isHidden && value.hasItsPlace(invoker)) {
            Result.success(Unit)
        } else {
            mayChange(path, access, invoker, value)
        }

    /**
     * Whether the invoker may change a person's value, hidden or not, through a command they may run. The command's own
     * level is not asked again. It is settled before the value is read, so a refusal does not show whether there is one.
     * The first line that applies holds:
     *
     * 1. the value belongs to a server and the place is none: [Denial.GuildOnly], whoever asks;
     * 2. it is the invoker's own: passes;
     * 3. it holds in every server: [Denial.OwnValueOnly], for an administrator too, and the grants are not asked;
     * 4. otherwise it is decided as [mayRun] decides, for the command's access made at least Administrator, so it is
     *    locked where the command is locked.
     *
     * @param path the canonical path of the command.
     * @param access the command's access, combined with those of the groups above it.
     * @param invoker who asks, and from where.
     * @param value whose value it is, and where it holds.
     * @return a success, or a failure with a [Denial].
     * @throws kotlin.coroutines.cancellation.CancellationException the caller's own.
     */
    suspend fun mayChange(path: CommandPath, access: Access, invoker: Invoker, value: PersonalValue): Result<Unit> =
        when {
            !value.hasItsPlace(invoker) -> Result.failure(Denial.GuildOnly())
            value.person == invoker.user -> Result.success(Unit)
            value.holdsEverywhere -> Result.failure(Denial.OwnValueOnly())
            // Another person's value needs Administrator, whatever the command's own level, and the command's lock
            // carries over.
            else -> decide(path, access.combinedWith(Access.Administrator), invoker, value.person)
        }

    // A value of a server is the invocation's server's, so outside a server there is none that it could be of.
    private fun PersonalValue.hasItsPlace(invoker: Invoker): Boolean =
        holdsEverywhere || invoker.location is InvocationLocation.Guild

    private suspend fun decide(
        path: CommandPath,
        access: Access,
        invoker: Invoker,
        valueOwner: UserId?,
    ): Result<Unit> {
        // Everyone is the one level that asks no permission, and a lock on it closes nothing.
        val needed = access.level.permission
        val location = invoker.location
        return when {
            needed == null -> Result.success(Unit)
            location !is InvocationLocation.Guild -> Result.failure(Denial.GuildOnly())
            Permission.ADMINISTRATOR in invoker.permissions || needed in invoker.permissions -> Result.success(Unit)
            access.isLocked -> Result.failure(Denial.LevelNotMet(access))
            else -> askGrants(
                AccessRequest(path, access, location, invoker.user, invoker.roles, invoker.permissions, valueOwner),
            )
        }
    }

    // Unwrapped inside the call, so that a failure that is returned and an exception that is thrown count the same.
    private suspend fun askGrants(request: AccessRequest): Result<Unit> =
        suspendCatching { grants.isGranted(request).getOrThrow() }.fold(
            onSuccess = { granted ->
                if (granted) Result.success(Unit) else Result.failure(Denial.LevelNotMet(request.access))
            },
            onFailure = { Result.failure(Denial.GrantUnknown(request.access, it)) },
        )
}
