package com.spartanlabs.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
//endregion

/**
 * Who asks, and from where.
 *
 * Nothing is checked or copied, so whoever makes one gives sets that do not change afterwards.
 *
 * @property user the person who asks.
 * @property location where they ask.
 * @property roles their roles in the server, or none in a direct message.
 * @property permissions their permissions in the server, not those in the channel, or none in a direct message.
 */
internal class Invoker(
    val user: UserId,
    val location: InvocationLocation,
    val roles: Set<RoleId>,
    val permissions: Set<Permission>,
)
