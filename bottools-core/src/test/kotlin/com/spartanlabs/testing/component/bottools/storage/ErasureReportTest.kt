package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.DataSetName.Companion.AccountLinks
import com.spartanlabs.bottools.storage.DataSetName.Companion.Subscriptions
import com.spartanlabs.bottools.storage.ErasureReport
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/**
 * Component tests - [ErasureReport]: a sorted copy of its counts that nobody can change, [ErasureReport.Empty], and
 * [ErasureReport.plus].
 */
class ErasureReportTest {

    private val trivia = DataSetName.ofPlugin(PluginId("trivia"))

    //region The counts
    @Test
    fun `the counts are kept and printed in the order of their names`() {
        val counts = mapOf(trivia to 3, Subscriptions to 0, AccountLinks to 2)
        val report = ErasureReport(counts)

        assertEquals(listOf(AccountLinks, Subscriptions, trivia), report.counts.keys.toList())
        assertEquals(counts, report.counts)
        assertEquals(
            "ErasureReport(counts={core.account_links=2, core.subscriptions=0, kv.trivia=3})",
            report.toString(),
        )
    }

    @Test
    fun `the empty report holds no count`() {
        assertEquals(emptyMap(), ErasureReport.Empty.counts)
        assertEquals(ErasureReport(emptyMap()), ErasureReport.Empty)
    }

    @Test
    fun `a negative count is refused`() {
        listOf(-1, Int.MIN_VALUE).forEach { count ->
            assertFailsWith<IllegalArgumentException> { ErasureReport(mapOf(AccountLinks to count)) }
        }
    }

    @Test
    fun `a report cannot be changed`() {
        val source = mutableMapOf(AccountLinks to 1)
        val report = ErasureReport(source)

        source[AccountLinks] = 5
        source[Subscriptions] = 2
        assertEquals(mapOf(AccountLinks to 1), report.counts)

        // Cast only so that a write can be tried.
        @Suppress("UNCHECKED_CAST")
        val writable = report.counts as MutableMap<DataSetName, Int>
        assertFailsWith<UnsupportedOperationException> { writable[AccountLinks] = 9 }
        assertEquals(mapOf(AccountLinks to 1), report.counts)
    }
    //endregion

    //region plus
    @Test
    fun `two reports add up name by name and keep the names of both`() {
        val ofA = mapOf(AccountLinks to 1, Subscriptions to 2)
        val ofB = mapOf(Subscriptions to 3, trivia to 4)
        val a = ErasureReport(ofA)
        val b = ErasureReport(ofB)

        assertEquals(mapOf(AccountLinks to 1, Subscriptions to 5, trivia to 4), (a + b).counts)
        assertEquals(ofA, a.counts)
        assertEquals(ofB, b.counts)
    }
    //endregion
}
