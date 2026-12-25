package com.spartanlabs.bottools.config

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * One thing that is wrong with a configuration, for the operator to put right.
 *
 * Problems come in a [ConfigFailure]. An application adds its own through the [ConfigReport] of a check. Equality is by
 * the key and the message. A problem is immutable.
 *
 * @property key the key it is about, such as `shutdown.grace`, or `null` for a problem of a properties file as a whole.
 * @property message what is wrong, with the name to set and what was expected. It never holds the text that was read for
 *   a key, but what was expected can follow from the value of another key, as the highest shard id does from the shard
 *   total.
 */
public class ConfigProblem internal constructor(
    public val key: String?,
    public val message: String,
) {

    /**
     * Whether [other] is a problem of the same key with the same message.
     *
     * @param other what to compare with.
     * @return `true` for a [ConfigProblem] with an equal [key] and an equal [message], else `false`.
     */
    override fun equals(other: Any?): Boolean =
        other is ConfigProblem && key == other.key && message == other.message

    /**
     * A hash of the key and the message.
     *
     * @return the same hash for equal problems.
     */
    override fun hashCode(): Int = Objects.hash(key, message)

    /**
     * The problem's key and message.
     *
     * @return `ConfigProblem(key=<key>, message=<message>)`.
     */
    override fun toString(): String = "ConfigProblem(key=$key, message=$message)"
}
