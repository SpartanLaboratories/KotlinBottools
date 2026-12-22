package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.text.CodecCase
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
//endregion

/**
 * Component tests - every supplied codec, through [CodecCase.ALL], and every chosen value of each: the value is read
 * back as itself from its stored form, the stored form is written back unchanged and the same on two calls, and
 * `parse` reads the value back from its shown form and from its stored form.
 */
class TextCodecsRoundTripTest {

    @Test
    fun `every value round-trips through the stored, typed and shown forms`() {
        CodecCase.ALL.forEach { it.assertRoundTrips() }
    }
}
