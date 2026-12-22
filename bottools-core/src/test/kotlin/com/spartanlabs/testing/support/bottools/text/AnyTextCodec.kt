package com.spartanlabs.testing.support.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.text.TextCodec
//endregion

/**
 * A codec that holds every text, the empty one included: `encode` is the identity and `decode` always succeeds, so the
 * list tests have an element codec whose stored form can be empty.
 */
internal object AnyTextCodec : TextCodec<String> {

    override val expects: String = "any text"

    override fun encode(value: String): String = value

    override fun decode(text: String): Result<String> = Result.success(text)
}
