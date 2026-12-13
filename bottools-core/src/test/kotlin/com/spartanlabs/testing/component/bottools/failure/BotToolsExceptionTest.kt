package com.spartanlabs.testing.component.bottools.failure

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
import java.io.PrintWriter
import java.io.StringWriter
import java.lang.reflect.Modifier
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [BotToolsException] in isolation, through kinds declared here: its stack trace stays empty when
 * built, thrown and filled in again, a cause keeps and prints its own frames, suppression is recorded, the message and
 * cause are kept, and the class is abstract with protected constructors only.
 */
class BotToolsExceptionTest {

    private val cause = IOException("lower level")
    private val probe = object : BotToolsException("probe", cause) {}

    @Test fun `has an empty stack trace when built`() = assertTrue(probe.stackTrace.isEmpty())

    @Test
    fun `has an empty stack trace after a throw and catch`() {
        val caught = assertFailsWith<BotToolsException> { throw probe }

        assertTrue(caught.stackTrace.isEmpty())
    }

    @Test
    fun `fillInStackTrace returns the same instance and keeps the stack trace empty`() {
        assertSame(probe, probe.fillInStackTrace())
        assertTrue(probe.stackTrace.isEmpty())
    }

    @Test
    fun `a cause keeps its own frames and they are printed`() {
        val printed = StringWriter().also { probe.printStackTrace(PrintWriter(it)) }.toString()

        assertTrue(cause.stackTrace.isNotEmpty())
        assertTrue("Caused by: java.io.IOException: lower level" in printed, printed)
        assertTrue("at ${cause.stackTrace.first().className}" in printed, printed)
    }

    @Test
    fun `records a suppressed exception`() {
        val suppressed = IOException("close failed")

        probe.addSuppressed(suppressed)

        assertEquals(listOf<Throwable>(suppressed), probe.suppressed.toList())
    }

    @Test
    fun `keeps its message and cause`() {
        assertEquals("probe", probe.message)
        assertSame(cause, probe.cause)
    }

    @Test fun `its cause defaults to null`() = assertNull(object : BotToolsException("probe") {}.cause)
    @Test fun `is abstract`() = assertTrue(Modifier.isAbstract(BotToolsException::class.java.modifiers))

    @Test
    fun `every constructor that is not synthetic is protected`() {
        val constructors = BotToolsException::class.java.declaredConstructors.filterNot { it.isSynthetic }

        assertTrue(constructors.isNotEmpty())
        constructors.forEach { assertTrue(Modifier.isProtected(it.modifiers), it.toString()) }
    }
}
