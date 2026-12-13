package com.spartanlabs.testing.gating.bottools.failure

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertSame
import kotlin.test.assertTrue
//endregion

/**
 * Gating tests - the smoke case of [BotToolsException]: a kind built on it keeps its message and its cause and carries
 * no stack trace. The component tests hold the rest of its behaviour.
 */
class BotToolsExceptionGatingTest {

    @Test
    fun `a kind keeps its message and cause and carries no stack trace`() {
        val cause = IllegalStateException("lower level")
        val kind = object : BotToolsException("a kind", cause) {}

        assertEquals("a kind", kind.message)
        assertSame(cause, kind.cause)
        assertTrue(kind.stackTrace.isEmpty())
    }
}
