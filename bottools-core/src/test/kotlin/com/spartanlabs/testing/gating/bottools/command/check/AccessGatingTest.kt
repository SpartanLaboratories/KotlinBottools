package com.spartanlabs.testing.gating.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.access.AccessGrants
import com.spartanlabs.bottools.command.check.AccessDecision
import com.spartanlabs.testing.support.bottools.command.check.OTHER
import com.spartanlabs.testing.support.bottools.command.check.PATH
import com.spartanlabs.testing.support.bottools.command.check.member
import com.spartanlabs.testing.support.bottools.command.check.outcome
import com.spartanlabs.testing.support.bottools.command.check.value
import com.spartanlabs.testing.support.bottools.command.option.INVOKER
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlinx.coroutines.test.runTest
//endregion

/** Gating tests - the smoke cases of who may run a command, and who may act on another person's value. */
@OptIn(ExperimentalBotToolsApi::class)
class AccessGatingTest {

    private val byDefault = AccessDecision(AccessGrants.None)

    @Test
    fun `a manager runs a manager's command, and a member is refused with the level`() = runTest {
        val manager = member(Permission.MANAGE_SERVER)

        assertEquals("passes", byDefault.mayRun(PATH, Access.Manager, manager).outcome())
        assertEquals("Manager", byDefault.mayRun(PATH, Access.Manager, member()).outcome())
    }

    @Test
    fun `a grant lets a member in, and never into a locked command`() = runTest {
        val granting = AccessDecision { Result.success(true) }

        assertEquals("passes", granting.mayRun(PATH, Access.Manager, member()).outcome())
        assertEquals("Manager", granting.mayRun(PATH, Access.Manager.locked(), member()).outcome())
    }

    @Test
    fun `a person changes their own value, and an administrator a member's`() = runTest {
        val administrator = member(Permission.ADMINISTRATOR)

        assertEquals("passes", byDefault.mayChange(PATH, Access.Everyone, member(), value(INVOKER)).outcome())
        assertEquals("Administrator", byDefault.mayChange(PATH, Access.Everyone, member(), value(OTHER)).outcome())
        assertEquals("passes", byDefault.mayChange(PATH, Access.Everyone, administrator, value(OTHER)).outcome())
    }
}
