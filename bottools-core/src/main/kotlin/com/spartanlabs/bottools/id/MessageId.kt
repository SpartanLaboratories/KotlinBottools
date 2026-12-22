package com.spartanlabs.bottools.id

/**
 * A Discord message's id: the snowflake JDA returns from `Message.getIdLong()`, as a typed `Long`.
 *
 * An id is never `0`. JDA and the stored data use `0` for "no such id" (a channel with no parent category reports a
 * parent id of `0`), and BotTools models that absence in the type that needs it, never as an id. The constructor
 * rejects `0` and accepts every other `Long`, a negative one included: a snowflake with the sign bit set is a negative
 * `Long`, and [toString] prints it as the unsigned number Discord shows.
 *
 * Converting from and to JDA is one call each way: `MessageId(message.idLong)` and `messageId.value`. JDA reports an
 * absent id as `0`, so a caller that may meet one tests for it first and decides what the absence means.
 *
 * This class reads no text and has no `parse`: code that turns text into an id checks for `0` before it constructs one.
 * A value class's check runs only through its constructor, so an id read from stored data is built after the stored `0`
 * has been mapped to the absence it stands for.
 *
 * @property value the snowflake, as a signed `Long`; never `0`.
 * @throws IllegalArgumentException if [value] is `0`.
 */
@JvmInline
public value class MessageId(public val value: Long) {

    init {
        require(value != 0L) { "A MessageId is never 0" }
    }

    /** The unsigned decimal form of [value], as JDA's `getId()` prints it: `-1` prints `18446744073709551615`. */
    override fun toString(): String = value.toULong().toString()
}
