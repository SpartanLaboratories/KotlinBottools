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
 * Component tests - every supplied codec, through [CodecCase.ALL]: each invalid text is a failure of `decode` and of
 * `parse`, never a throw, a new stackless `ValueFormatException` with no cause whose phrase is the codec's and whose
 * message and phrase hold no part of the sentinel; and `encode` and `format` refuse each unheld value with an
 * `IllegalArgumentException` whose message holds no part of the value.
 */
class TextCodecsFailureTest {

    @Test
    fun `every invalid text is a failure of the codec's phrase that never carries the input`() {
        CodecCase.ALL.forEach { it.assertRejectsInvalid() }
    }

    @Test
    fun `every unheld value is refused with a message that never carries it`() {
        CodecCase.ALL.forEach { it.assertRefusesUnheld() }
    }
}
