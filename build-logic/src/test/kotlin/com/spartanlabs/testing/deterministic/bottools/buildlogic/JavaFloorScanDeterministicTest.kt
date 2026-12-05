package com.spartanlabs.testing.deterministic.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import FloorScan
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic tests - pure input-to-output checks over [FloorScan.plus], the combination of two
 * scans of the Java floor: the counts added, the violations joined in order, the empty scan as the
 * neutral one, and the operands left as they were. It reads no file.
 */
class JavaFloorScanDeterministicTest {

    @Test
    fun `the counts are added and this scan's violations come before the other's`() {
        val first = FloorScan(2, listOf("a", "b"))
        val second = FloorScan(3, listOf("c"))

        assertEquals(FloorScan(5, listOf("a", "b", "c")), first + second)
        assertEquals(FloorScan(5, listOf("c", "a", "b")), second + first)
    }

    @Test
    fun `the empty scan is neutral on either side`() {
        val scan = FloorScan(4, listOf("a"))

        assertEquals(FloorScan(0, emptyList()), FloorScan.EMPTY)
        assertEquals(scan, FloorScan.EMPTY + scan)
        assertEquals(scan, scan + FloorScan.EMPTY)
        assertEquals(FloorScan.EMPTY, FloorScan.EMPTY + FloorScan.EMPTY)
    }

    @Test
    fun `combining returns a new scan and leaves both operands as they were`() {
        val first = FloorScan(1, listOf("a"))
        val second = FloorScan(1, listOf("b"))

        first + second

        assertEquals(FloorScan(1, listOf("a")), first)
        assertEquals(FloorScan(1, listOf("b")), second)
    }
}
