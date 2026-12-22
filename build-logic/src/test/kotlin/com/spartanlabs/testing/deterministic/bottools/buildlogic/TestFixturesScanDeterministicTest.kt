package com.spartanlabs.testing.deterministic.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import FixturesScan
import TestFixturesScan
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotSame
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic tests - pure input-to-output checks over [TestFixturesScan.findingsOf] and [FixturesScan.plus]: the two
 * constants written out, the exact text of a finding by name and by capability, their order within a variant, fields of the
 * wrong type read as absent, and the combination of two scans (the counts added, the findings joined in order, the empty scan
 * as the neutral one, the operands left as they were). It reads no file.
 */
class TestFixturesScanDeterministicTest {

    private val label = "maven/module.json"

    private fun capability(name: Any?): Map<String, Any?> = mapOf("group" to "g", "name" to name, "version" to "1")

    //region the constants
    @Test
    fun `the variant prefix is testFixtures and the capability suffix is -test-fixtures`() {
        assertEquals("testFixtures", TestFixturesScan.VARIANT_PREFIX)
        assertEquals("-test-fixtures", TestFixturesScan.CAPABILITY_SUFFIX)
    }
    //endregion

    //region findingsOf
    @Test
    fun `a variant named testFixturesApiElements with no capability gives exactly the name finding`() {
        assertEquals(
            listOf("maven/module.json: variant 'testFixturesApiElements' is a test-fixtures variant: its name starts with testFixtures"),
            TestFixturesScan.findingsOf(label, mapOf("name" to "testFixturesApiElements")),
        )
    }

    @Test
    fun `a variant with a capability named x-test-fixtures gives exactly the capability finding`() {
        assertEquals(
            listOf("maven/module.json: variant 'apiElements' carries the test-fixtures capability g:x-test-fixtures:1: its name ends with -test-fixtures"),
            TestFixturesScan.findingsOf(label, mapOf("name" to "apiElements", "capabilities" to listOf(capability("x-test-fixtures")))),
        )
    }

    @Test
    fun `a variant with both gives the name line first, then the capability line`() {
        val variant = mapOf("name" to "testFixturesApiElements", "capabilities" to listOf(capability("x-test-fixtures")))

        assertEquals(
            listOf(
                "maven/module.json: variant 'testFixturesApiElements' is a test-fixtures variant: its name starts with testFixtures",
                "maven/module.json: variant 'testFixturesApiElements' carries the test-fixtures capability g:x-test-fixtures:1: its name ends with -test-fixtures",
            ),
            TestFixturesScan.findingsOf(label, variant),
        )
    }

    @Test
    fun `two matching capabilities give two lines in file order`() {
        val variant = mapOf("name" to "apiElements", "capabilities" to listOf(capability("b-test-fixtures"), capability("a-test-fixtures")))

        assertEquals(
            listOf(
                "maven/module.json: variant 'apiElements' carries the test-fixtures capability g:b-test-fixtures:1: its name ends with -test-fixtures",
                "maven/module.json: variant 'apiElements' carries the test-fixtures capability g:a-test-fixtures:1: its name ends with -test-fixtures",
            ),
            TestFixturesScan.findingsOf(label, variant),
        )
    }

    @Test
    fun `a variant with no name and a matching capability gives the capability line, naming the variant null`() {
        assertEquals(
            listOf("maven/module.json: variant 'null' carries the test-fixtures capability g:x-test-fixtures:1: its name ends with -test-fixtures"),
            TestFixturesScan.findingsOf(label, mapOf("capabilities" to listOf(capability("x-test-fixtures")))),
        )
    }

    @Test
    fun `a matching capability with no group and no version is named with null in their place`() {
        val variant = mapOf("name" to "apiElements", "capabilities" to listOf(mapOf("name" to "x-test-fixtures")))

        assertEquals(
            listOf("maven/module.json: variant 'apiElements' carries the test-fixtures capability null:x-test-fixtures:null: its name ends with -test-fixtures"),
            TestFixturesScan.findingsOf(label, variant),
        )
    }

    @Test
    fun `a capability whose name ends in the suffix in another case gives no line`() {
        val variant = mapOf("name" to "apiElements", "capabilities" to listOf(capability("x-Test-Fixtures"), capability("x-TEST-FIXTURES")))

        assertEquals(emptyList(), TestFixturesScan.findingsOf(label, variant))
    }

    @Test
    fun `a capabilities entry that is not an object, or whose name is not a string, is ignored beside one that matches`() {
        val capabilities = listOf("a-test-fixtures", 7, null, capability(7), capability(listOf("b-test-fixtures")), capability("x-test-fixtures"))

        assertEquals(
            listOf("maven/module.json: variant 'apiElements' carries the test-fixtures capability g:x-test-fixtures:1: its name ends with -test-fixtures"),
            TestFixturesScan.findingsOf(label, mapOf("name" to "apiElements", "capabilities" to capabilities)),
        )
    }

    @Test
    fun `a field of the wrong type gives no line and no failure`() {
        assertEquals(emptyList(), TestFixturesScan.findingsOf(label, mapOf("name" to 7)))
        assertEquals(emptyList(), TestFixturesScan.findingsOf(label, mapOf("name" to "apiElements", "capabilities" to "x-test-fixtures")))
        assertEquals(
            emptyList(),
            TestFixturesScan.findingsOf(label, mapOf("name" to "apiElements", "capabilities" to listOf(mapOf("group" to "g", "version" to "1")))),
        )
    }
    //endregion

    //region plus
    @Test
    fun `the counts are added and this scan's findings come before the other's`() {
        val first = FixturesScan(2, listOf("a", "b"))
        val second = FixturesScan(3, listOf("c"))

        assertEquals(FixturesScan(5, listOf("a", "b", "c")), first + second)
        assertEquals(FixturesScan(5, listOf("c", "a", "b")), second + first)
    }

    @Test
    fun `the empty scan is neutral on either side`() {
        val scan = FixturesScan(4, listOf("a"))

        assertEquals(FixturesScan(0, emptyList()), FixturesScan.EMPTY)
        assertEquals(scan, FixturesScan.EMPTY + scan)
        assertEquals(scan, scan + FixturesScan.EMPTY)
    }

    @Test
    fun `combining returns a new scan and leaves both operands as they were`() {
        val first = FixturesScan(1, listOf("a"))
        val second = FixturesScan(2, listOf("b"))

        val combined = first + second

        assertNotSame(first, combined)
        assertNotSame(second, combined)
        assertEquals(FixturesScan(1, listOf("a")), first)
        assertEquals(FixturesScan(2, listOf("b")), second)
    }
    //endregion
}
