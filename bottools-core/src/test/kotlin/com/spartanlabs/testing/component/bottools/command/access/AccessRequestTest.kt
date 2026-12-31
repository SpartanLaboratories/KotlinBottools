package com.spartanlabs.testing.component.bottools.command.access

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.access.AccessRequest
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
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
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotEquals
import kotlin.test.assertNull
//endregion

/** Component tests - [AccessRequest]: what it holds, its equality, its copies and its text. */
@OptIn(ExperimentalBotToolsApi::class)
class AccessRequestTest {

    private val path = CommandPath("movie", "search")
    private val roles = setOf(RoleId(5))
    private val permissions = setOf(Permission.MESSAGE_SEND)
    private val request = AccessRequest(path, Access.Manager, HERE, INVOKER, roles, permissions)
    private val aboutAnother = AccessRequest(path, Access.Manager, HERE, INVOKER, roles, permissions, UserId(7))

    @Test
    fun `a request holds what it was made with, and no other person by default`() {
        assertEquals(path, request.path)
        assertEquals(Access.Manager, request.access)
        assertEquals(HERE, request.location)
        assertEquals(INVOKER, request.member)
        assertEquals(roles, request.roles)
        assertEquals(permissions, request.permissions)
        assertNull(request.valueOwner)
        assertEquals(UserId(7), aboutAnother.valueOwner)
    }

    @Test
    fun `requests are equal by all seven values`() {
        val alike = AccessRequest(
            CommandPath("movie", "search"),
            Access.Manager,
            InvocationLocation.Guild(GuildId(1), ChannelId(2)),
            UserId(42),
            setOf(RoleId(5)),
            setOf(Permission.MESSAGE_SEND),
        )
        val elsewhere = InvocationLocation.Guild(GuildId(1), ChannelId(3))
        val different = mapOf(
            "path" to AccessRequest(CommandPath("movie"), Access.Manager, HERE, INVOKER, roles, permissions),
            "access" to AccessRequest(path, Access.Administrator, HERE, INVOKER, roles, permissions),
            "location" to AccessRequest(path, Access.Manager, elsewhere, INVOKER, roles, permissions),
            "member" to AccessRequest(path, Access.Manager, HERE, UserId(8), roles, permissions),
            "roles" to AccessRequest(path, Access.Manager, HERE, INVOKER, emptySet(), permissions),
            "permissions" to AccessRequest(path, Access.Manager, HERE, INVOKER, roles, emptySet()),
            "valueOwner" to aboutAnother,
        )

        assertEquals(request, alike)
        assertEquals(request.hashCode(), alike.hashCode())
        different.forEach { (property, other) -> assertNotEquals(request, other, property) }
        assertNotEquals<Any>(request, "movie search")
    }

    @Test
    fun `the roles and the permissions are copies that cannot be changed`() {
        val givenRoles = mutableSetOf(RoleId(5))
        val givenPermissions = mutableSetOf(Permission.MESSAGE_SEND)
        val copied = AccessRequest(path, Access.Manager, HERE, INVOKER, givenRoles, givenPermissions)

        givenRoles += RoleId(6)
        givenPermissions += Permission.ADMINISTRATOR

        assertEquals(roles, copied.roles)
        assertEquals(permissions, copied.permissions)
        assertFailsWith<UnsupportedOperationException> { (copied.roles as MutableSet<RoleId>).add(RoleId(6)) }
        assertFailsWith<UnsupportedOperationException> {
            (copied.permissions as MutableSet<Permission>).add(Permission.ADMINISTRATOR)
        }
    }

    @Test
    fun `a request prints all seven`() {
        val start = "AccessRequest(path=movie search, access=Access(Manager), location=Guild(guild=1, channel=2), " +
            "member=42, roles=[5], permissions=[MESSAGE_SEND], "

        assertEquals("${start}valueOwner=null)", request.toString())
        assertEquals("${start}valueOwner=7)", aboutAnother.toString())
    }
}
