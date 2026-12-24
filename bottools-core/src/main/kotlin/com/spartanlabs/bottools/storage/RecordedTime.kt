package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Instant
//endregion

/** A stored time that may not have happened yet: [NotYet], or [At] a time. */
public sealed interface RecordedTime {

    /** It has not happened, or nothing is known of it. */
    public data object NotYet : RecordedTime

    /**
     * It happened, or is due, at [time].
     *
     * The time is kept in whole milliseconds, so a value read back from a store equals the value that was stored.
     *
     * @param time the time; its part below a millisecond is dropped, and a time further away than a [Long] of
     *   milliseconds from the epoch holds is kept as the nearest one it does.
     */
    public class At(time: Instant) : RecordedTime {

        /** The time, in whole milliseconds. */
        public val time: Instant = time.toWholeMilliseconds()

        /**
         * Compares by [time].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is an [At] of the same time.
         */
        override fun equals(other: Any?): Boolean = other is At && time == other.time

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [time].
         */
        override fun hashCode(): Int = time.hashCode()

        /**
         * The time, for a log or a test.
         *
         * @return a text that holds [time].
         */
        override fun toString(): String = "At(time=$time)"
    }
}

/**
 * This time as a store keeps it: in whole milliseconds.
 *
 * @return this time without its part below a millisecond, or the nearest time that a [Long] of milliseconds from the
 *   epoch holds when this one is further away.
 */
internal fun Instant.toWholeMilliseconds(): Instant = Instant.fromEpochMilliseconds(toEpochMilliseconds())
