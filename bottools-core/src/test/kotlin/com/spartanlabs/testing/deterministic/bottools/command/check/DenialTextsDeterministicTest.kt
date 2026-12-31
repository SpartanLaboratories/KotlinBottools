package com.spartanlabs.testing.deterministic.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.check.Denial
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/** Deterministic tests - the exact text of each refusal. */
class DenialTextsDeterministicTest {

    private val cause = IOException("the store is closed")

    @Test
    fun `a level that is not met names the permission it needs`() {
        val manager = "You need the Manage Server permission to do this."
        val administrator = "You need the Administrator permission to do this."

        assertText(manager, Denial.LevelNotMet(Access.Manager))
        assertText(manager, Denial.LevelNotMet(Access.Manager.locked()))
        assertText(administrator, Denial.LevelNotMet(Access.Administrator))
        assertText(administrator, Denial.LevelNotMet(Access.Administrator.locked()))
    }

    @Test
    fun `a grant that could not be checked names the permission it needs`() {
        val manager = "It could not be checked whether you may do this. It needs the Manage Server permission."
        val administrator = "It could not be checked whether you may do this. It needs the Administrator permission."

        assertText(manager, Denial.GrantUnknown(Access.Manager, cause))
        assertText(manager, Denial.GrantUnknown(Access.Manager.locked(), cause))
        assertText(administrator, Denial.GrantUnknown(Access.Administrator, cause))
        assertText(administrator, Denial.GrantUnknown(Access.Administrator.locked(), cause))
    }

    @Test
    fun `a refusal outside a server names the server`() =
        assertText("This can be used only in a server.", Denial.GuildOnly())

    @Test
    fun `another person's value says who can act on it`() =
        assertText("Only the person whose value it is can do this.", Denial.OwnValueOnly())

    private fun assertText(expected: String, denial: Denial) {
        assertEquals(expected, denial.reason)
        assertEquals(expected, denial.message)
    }
}
