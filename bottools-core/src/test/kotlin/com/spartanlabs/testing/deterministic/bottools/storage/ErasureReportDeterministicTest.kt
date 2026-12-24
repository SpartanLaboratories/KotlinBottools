package com.spartanlabs.testing.deterministic.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.DataSetName.Companion.AccountLinks
import com.spartanlabs.bottools.storage.DataSetName.Companion.Subscriptions
import com.spartanlabs.bottools.storage.ErasureReport
import com.spartanlabs.bottools.storage.ErasureReport.Companion.Empty
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/**
 * Deterministic tests - [ErasureReport.plus] at its edges: with the empty report, in either order, however reports are
 * grouped, and at the largest count.
 */
class ErasureReportDeterministicTest {

    private val trivia = DataSetName.ofPlugin(PluginId("trivia"))
    private val a = ErasureReport(mapOf(AccountLinks to 1, Subscriptions to 2))
    private val b = ErasureReport(mapOf(Subscriptions to 3, trivia to 4))
    private val c = ErasureReport(mapOf(AccountLinks to 5))

    @Test
    fun `the empty report changes nothing it is added to`() {
        assertEquals(a, a + Empty)
        assertEquals(a, Empty + a)
        assertEquals(Empty, Empty + Empty)
    }

    @Test
    fun `two reports add up alike in either order`() {
        val sum = ErasureReport(mapOf(AccountLinks to 1, Subscriptions to 5, trivia to 4))

        assertEquals(sum, a + b)
        assertEquals(sum, b + a)
        assertEquals((a + b).toString(), (b + a).toString())
    }

    @Test
    fun `three reports add up alike however they are grouped`() {
        val sum = ErasureReport(mapOf(AccountLinks to 6, Subscriptions to 5, trivia to 4))

        assertEquals(sum, (a + b) + c)
        assertEquals(sum, a + (b + c))
    }

    @Test
    fun `a count past an Int is refused`() {
        val max = ErasureReport(mapOf(AccountLinks to Int.MAX_VALUE))

        assertEquals(max, max + ErasureReport(mapOf(AccountLinks to 0)))
        assertFailsWith<ArithmeticException> { max + ErasureReport(mapOf(AccountLinks to 1)) }
    }
}
