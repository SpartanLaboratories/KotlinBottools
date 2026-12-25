package com.spartanlabs.testing.support.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodec
//endregion

/**
 * A codec that breaks its contract: whole numbers whose `encode` and `parse` accept any number and whose `decode`
 * accepts only 0 to 100, so it writes texts that it cannot read back.
 */
internal object LoosePercentCodec : TextCodec<Int> {

    override val expects: String = "a percentage from 0 to 100"

    override fun encode(value: Int): String = value.toString()

    override fun decode(text: String): Result<Int> =
        text.toIntOrNull()?.takeIf { it in 0..100 }?.let { Result.success(it) } ?: failure()

    override fun parse(input: String): Result<Int> =
        input.trim().toIntOrNull()?.let { Result.success(it) } ?: failure()

    private fun failure(): Result<Int> = Result.failure(ValueFormatException(expects))
}
