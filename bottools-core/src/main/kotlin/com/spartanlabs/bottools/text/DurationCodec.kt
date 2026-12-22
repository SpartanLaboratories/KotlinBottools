package com.spartanlabs.bottools.text

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

/**
 * The codec of [TextCodecs.duration]: a duration in [range], stored as its ISO-8601 text and read by [parse] in every
 * form the standard library reads.
 *
 * [range] is above zero and finite, so zero, a negative and the infinite duration are never held.
 *
 * @property range the durations held.
 * @throws IllegalArgumentException if [range] is empty, its lower bound is not above zero or its upper bound is
 *   infinite.
 */
internal class DurationCodec(private val range: ClosedRange<Duration>) : TextCodec<Duration> {

    init {
        require(!range.isEmpty()) { "The range must not be empty" }
        require(range.start > Duration.ZERO) { "The lower bound must be above zero" }
        require(range.endInclusive.isFinite()) { "The upper bound must be finite" }
    }

    /** `a duration from <start> to <end>`, the bounds in `Duration.toString()` form. */
    override val expects: String = "a duration from ${range.start} to ${range.endInclusive}"

    /**
     * `Duration.toIsoString()` of [value], such as `PT1H30M`.
     *
     * @param value the duration to write.
     * @return its stored text.
     * @throws IllegalArgumentException if [value] is outside [range].
     */
    override fun encode(value: Duration): String {
        require(value in range) { CodecSupport.refusal(expects) }
        return value.toIsoString()
    }

    /**
     * Reads exactly the text `Duration.toIsoString()` writes for a duration in [range].
     *
     * @param text the stored text.
     * @return the duration, or a failure of [expects] for any other text.
     */
    override fun decode(text: String): Result<Duration> =
        // Printing back as the text read rejects the forms parseOrNull accepts but toIsoString never writes.
        Duration.parseOrNull(text)?.takeIf { it in range && it.toIsoString() == text }?.let { Result.success(it) }
            ?: CodecSupport.failure(expects)

    /**
     * Reads the trimmed [input] in every form `Duration.parseOrNull` reads, such as `10s`, `1h 30m`, `PT1H30M` or `P1D`.
     *
     * @param input the typed text.
     * @return the duration, or a failure of [expects] for a text that is no duration or one outside [range].
     */
    override fun parse(input: String): Result<Duration> =
        Duration.parseOrNull(input.trim())?.takeIf { it in range }?.let { Result.success(it) }
            ?: CodecSupport.failure(expects)

    /**
     * `Duration.toString()` of [value], such as `1h 30m`.
     *
     * @param value the duration to show.
     * @return its shown text.
     * @throws IllegalArgumentException if [value] is outside [range].
     */
    override fun format(value: Duration): String {
        require(value in range) { CodecSupport.refusal(expects) }
        return value.toString()
    }
}
