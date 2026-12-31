package com.spartanlabs.testing.component.bottools.command.access

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.access.AccessGrants
import com.spartanlabs.bottools.command.access.AccessRequest
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.testing.support.bottools.command.context.HERE
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertSame
import kotlinx.coroutines.test.runTest
//endregion

/** Component tests - [AccessGrants]: the default, and an implementation written as a lambda. */
@OptIn(ExperimentalBotToolsApi::class)
class AccessGrantsTest {

    @Test
    fun `the default grants nothing`() = runTest {
        assertEquals(Result.success(false), AccessGrants.None.isGranted(request("poll")))
        assertEquals(Result.success(false), AccessGrants.None.isGranted(request("poll", valueOwner = UserId(7))))
    }

    @Test
    fun `a lambda is an implementation, and its yes and its no come back`() = runTest {
        val grants = AccessGrants { request -> Result.success(request.path == CommandPath("poll")) }

        assertEquals(Result.success(true), grants.isGranted(request("poll")))
        assertEquals(Result.success(false), grants.isGranted(request("movie")))
    }

    @Test
    fun `a lambda's failure comes back as it returned it`() = runTest {
        val failure = IOException("the store is closed")
        val grants = AccessGrants { Result.failure(failure) }

        assertSame(failure, grants.isGranted(request("poll")).exceptionOrNull())
    }

    // Asked by a member who holds every permission.
    private fun request(command: String, valueOwner: UserId? = null) = AccessRequest(
        CommandPath(command),
        Access.Manager,
        HERE,
        INVOKER,
        setOf(RoleId(5)),
        Permission.entries.toSet(),
        valueOwner,
    )
}
