package com.spartanlabs.testing.deterministic.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
import com.spartanlabs.bottools.storage.requirePageLimit
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/**
 * Deterministic tests - [requirePageLimit] at its edges: the limits it accepts, and the message for each it refuses.
 */
class PageLimitDeterministicTest {

    @Test
    fun `a page's limit is from 1 to 1000`() {
        assertEquals(1000, MAX_PAGE_LIMIT)
        listOf(1, 1000).forEach { requirePageLimit(it) }
        listOf(0, 1001).forEach { limit ->
            val thrown = assertFailsWith<IllegalArgumentException> { requirePageLimit(limit) }

            assertEquals("A page's limit is from 1 to 1000, not $limit", thrown.message)
        }
    }
}
