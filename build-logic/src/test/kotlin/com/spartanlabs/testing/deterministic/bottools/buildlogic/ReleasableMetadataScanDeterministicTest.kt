package com.spartanlabs.testing.deterministic.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import MetadataScan
import ReleasableMetadataScan
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic tests - pure input-to-output checks over [ReleasableMetadataScan.tagViolation] and
 * [MetadataScan.plus]: a release tag against the published version (no tag, a tag equal to the
 * version with or without one leading `v`, a tag of another version and the text it gives), and the
 * combination of two scans (the counts added, the violations joined in order, the empty scan as the
 * neutral one, the operands left as they were). It reads no file.
 */
class ReleasableMetadataScanDeterministicTest {

    //region tagViolation
    @Test
    fun `no tag gives no violation`() {
        assertNull(ReleasableMetadataScan.tagViolation(null, "1.0.0"))
        assertNull(ReleasableMetadataScan.tagViolation(null, "1.0.0-SNAPSHOT"))
    }

    @Test
    fun `a tag equal to the published version, with or without a leading v, gives no violation`() {
        assertNull(ReleasableMetadataScan.tagViolation("1.2.3", "1.2.3"))
        assertNull(ReleasableMetadataScan.tagViolation("v1.2.3", "1.2.3"))
    }

    @Test
    fun `a tag of another version gives the violation text, naming the tag as given`() {
        assertEquals(
            "the release tag 1.2.3 is not the published version 1.2.4",
            ReleasableMetadataScan.tagViolation("1.2.3", "1.2.4"),
        )
        assertEquals(
            "the release tag v1.2.3 is not the published version 1.2.4",
            ReleasableMetadataScan.tagViolation("v1.2.3", "1.2.4"),
        )
    }

    @Test
    fun `only one leading v is dropped`() {
        assertEquals(
            "the release tag vv1.2.3 is not the published version 1.2.3",
            ReleasableMetadataScan.tagViolation("vv1.2.3", "1.2.3"),
        )
    }
    //endregion

    //region plus
    @Test
    fun `the counts are added and this scan's violations come before the other's`() {
        val first = MetadataScan(2, listOf("a", "b"))
        val second = MetadataScan(3, listOf("c"))

        assertEquals(MetadataScan(5, listOf("a", "b", "c")), first + second)
        assertEquals(MetadataScan(5, listOf("c", "a", "b")), second + first)
    }

    @Test
    fun `the empty scan is neutral on either side`() {
        val scan = MetadataScan(4, listOf("a"))

        assertEquals(MetadataScan(0, emptyList()), MetadataScan.EMPTY)
        assertEquals(scan, MetadataScan.EMPTY + scan)
        assertEquals(scan, scan + MetadataScan.EMPTY)
        assertEquals(MetadataScan.EMPTY, MetadataScan.EMPTY + MetadataScan.EMPTY)
    }

    @Test
    fun `combining returns a new scan and leaves both operands as they were`() {
        val first = MetadataScan(1, listOf("a"))
        val second = MetadataScan(1, listOf("b"))

        first + second

        assertEquals(MetadataScan(1, listOf("a")), first)
        assertEquals(MetadataScan(1, listOf("b")), second)
    }
    //endregion
}
