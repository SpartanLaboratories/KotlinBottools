package com.spartanlabs.bottools.command.access

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * The one part of the decision of who may run a command that an application can replace: whether a server has granted
 * something to a member who does not meet its level.
 *
 * It only adds. Whatever it answers, an administrator passes, a locked command stays closed to a member below its
 * level, and nothing opens outside a server.
 *
 * It is asked in a server alone, about a member who has neither Discord's Administrator permission nor the permission
 * of the level asked for, where the access is not locked. For running a command that level is the command's own. For
 * reading a hidden value of another member of the server, or changing one of their values, it is Administrator. It is
 * never asked about running a command that everyone may run, nor about a value that holds in every server.
 *
 * `true` lets the member in and `false` refuses. An exception, returned as a failure or thrown, refuses too, as one
 * that could not be checked. An `Error`, thrown or held in a returned failure, is no refusal and passes through, and so
 * does the caller's own cancellation.
 *
 * Each question is asked once, and a failure is not retried. No time limit is set, so an implementation sets its own
 * where it needs one.
 *
 * It can be called from several threads at once. A caller that lists commands asks it once for each one that a person
 * does not meet, so an implementation over a store wants a cache for each server.
 *
 * An implementation that looks at the path alone also hands out the reach over other people's values: a member whom it
 * grants a command may then change other members' values in it. So look at [AccessRequest.valueOwner].
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * ```kotlin
 * // One role hosts the polls of its server, and reaches no other member's values.
 * @OptIn(ExperimentalBotToolsApi::class)
 * fun pollHosts(hosts: RoleId): AccessGrants = AccessGrants { request ->
 *     Result.success(request.valueOwner == null && request.path == CommandPath("poll") && hosts in request.roles)
 * }
 * ```
 */
@ExperimentalBotToolsApi
public fun interface AccessGrants {

    /**
     * Whether the server has granted this. It has no side effect.
     *
     * @param request who asks, where, and about what.
     * @return `true` to let the member in, `false` to refuse, or a failure where it cannot be told.
     */
    public suspend fun isGranted(request: AccessRequest): Result<Boolean>

    /** Holds the default, [None]. */
    @ExperimentalBotToolsApi
    public companion object {

        /** Grants nothing: only a level is met. */
        public val None: AccessGrants = AccessGrants { Result.success(false) }
    }
}
