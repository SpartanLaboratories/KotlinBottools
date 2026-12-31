package com.spartanlabs.bottools.command.access

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
import java.util.Objects
//endregion

/**
 * What a server's grants are asked: may this member have this, although they do not meet its level?
 *
 * The constructor is public, so that an application can test its own [AccessGrants], and checks nothing. Equality is by
 * all seven properties, and a request is immutable.
 *
 * Look at [valueOwner] before answering. Where it is not `null`, a yes lets the member read a hidden value of another
 * member, or change one of their values, and not merely run a command.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @property path the canonical path of the command, the same in every form it is invoked in.
 * @property access the access asked for. The library asks with an unlocked `Manager` or `Administrator`: the command's
 *   own for running it, and `Administrator` for a question about another person's value, whatever the command's own.
 * @property location the server and the channel.
 * @property member who asks.
 * @param roles the member's roles. The set is copied.
 * @param permissions the member's permissions in the server. The set is copied.
 * @property valueOwner the person whose value the member asks to read or change, or `null` for a question about running
 *   the command. An implementation that does not look at it hands out the reach over other people's values with the
 *   command.
 */
// The constructor takes the values of one question, each of them a property of it.
@Suppress("LongParameterList")
@ExperimentalBotToolsApi
public class AccessRequest(
    public val path: CommandPath,
    public val access: Access,
    public val location: InvocationLocation.Guild,
    public val member: UserId,
    roles: Set<RoleId>,
    permissions: Set<Permission>,
    public val valueOwner: UserId? = null,
) {

    /**
     * The member's roles, in a set that cannot be changed. Whoever makes the request leaves out `@everyone`, whose id
     * is the server's: it is not removed here.
     */
    public val roles: Set<RoleId> = Collections.unmodifiableSet(roles.toSet())

    /** The member's permissions in the server, not those in the channel, in a set that cannot be changed. */
    public val permissions: Set<Permission> = Collections.unmodifiableSet(permissions.toSet())

    /**
     * Compares by all seven properties.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is an [AccessRequest] whose seven properties equal these.
     */
    override fun equals(other: Any?): Boolean =
        other is AccessRequest &&
            path == other.path &&
            access == other.access &&
            location == other.location &&
            member == other.member &&
            roles == other.roles &&
            permissions == other.permissions &&
            valueOwner == other.valueOwner

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of the seven properties.
     */
    override fun hashCode(): Int = Objects.hash(path, access, location, member, roles, permissions, valueOwner)

    /**
     * The request, for a log or a test. It holds ids that identify people.
     *
     * @return `AccessRequest(path=<path>, access=<access>, …, valueOwner=<valueOwner>)`, with all seven properties in
     *   the order of the constructor.
     */
    override fun toString(): String =
        "AccessRequest(path=$path, access=$access, location=$location, member=$member, roles=$roles, " +
            "permissions=$permissions, valueOwner=$valueOwner)"
}
