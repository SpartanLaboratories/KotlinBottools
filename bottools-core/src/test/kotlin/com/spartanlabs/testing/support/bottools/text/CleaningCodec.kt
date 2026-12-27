package com.spartanlabs.testing.support.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.text.TextCodec
//endregion

/**
 * A codec that holds every text, as [AnyTextCodec] does, and whose [parse] cleans what is typed: a typed text can break a
 * store's rule where the stored text does not, and a text that is not empty can be read as the empty one.
 */
internal object CleaningCodec : TextCodec<String> by AnyTextCodec {

    /**
     * Reads [input] with every U+0000 removed and nothing trimmed; it never fails.
     *
     * @param input the typed text.
     * @return `Result.success` of [input] without its U+0000 characters, which can be the empty text.
     */
    override fun parse(input: String): Result<String> = Result.success(input.replace("\u0000", ""))
}
