package com.spartanlabs.testing.component.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.check.Denial
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.testing.support.bottools.annotation.classFileText
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
//endregion

/** Component tests - [Denial]: what a refusal carries, and what it refuses to be made of. */
class DenialTest {

    private val cause = IOException("the store is closed")

    @Test
    fun `a denial carries its reason as its message, and the cause it was given`() {
        val denial = Denial("The shop is closed.", cause)

        assertEquals("The shop is closed.", denial.reason)
        assertEquals("The shop is closed.", denial.message)
        assertSame(cause, denial.cause)
        assertNull(Denial("The shop is closed.").cause)
    }

    @Test
    fun `a blank reason is refused`() {
        listOf("", " ").forEach { blank ->
            val refused = assertFailsWith<IllegalArgumentException> { Denial(blank) }

            assertEquals("The reason must not be blank", refused.message)
        }
    }

    @Test
    fun `a plugin adds a kind of its own`() {
        val denial: Throwable = SlowMode(seconds = 5)

        assertIs<BotToolsException>(denial)
        assertIs<Denial>(denial)
        assertEquals("Try again in 5 seconds.", denial.reason)
        assertEquals(5, assertIs<SlowMode>(denial).seconds)
    }

    @Test
    fun `a denial is stackless`() {
        val denials = listOf(
            Denial("The shop is closed."),
            Denial.LevelNotMet(Access.Manager),
            Denial.GrantUnknown(Access.Manager, cause),
            Denial.GuildOnly(),
            Denial.OwnValueOnly(),
        )

        denials.forEach { assertEquals(0, it.stackTrace.size, it.toString()) }
    }

    @Test
    fun `a level is kept without its lock`() {
        val locked = Access.Manager.locked()

        assertEquals(Access.Manager, Denial.LevelNotMet(locked).level)
        assertEquals(Access.Manager, Denial.GrantUnknown(locked, cause).level)
    }

    @Test
    fun `neither kind that names a level takes Everyone, locked or not`() {
        listOf(Access.Everyone, Access.Everyone.locked()).forEach { everyone ->
            assertFailsWith<IllegalArgumentException>("$everyone") { Denial.LevelNotMet(everyone) }
            assertFailsWith<IllegalArgumentException>("$everyone") { Denial.GrantUnknown(everyone, cause) }
        }
    }

    @Test
    fun `its class file carries SupportedExtension`() {
        assertTrue(
            "Lcom/spartanlabs/annotation/SupportedExtension;" in classFileText(Denial::class.java),
            "no SupportedExtension in the class file",
        )
    }

    private class SlowMode(val seconds: Int) : Denial("Try again in $seconds seconds.")
}
