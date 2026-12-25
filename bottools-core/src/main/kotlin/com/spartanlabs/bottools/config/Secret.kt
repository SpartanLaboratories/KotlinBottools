package com.spartanlabs.bottools.config

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.security.MessageDigest
//endregion

/**
 * A text that must not be shown, such as a bot's token or an API key.
 *
 * It prints as `Secret(***)`, so a message, a log line or a data class that holds one shows nothing of it. [expose] is
 * the only way to the text.
 *
 * Equality is by the text, compared with [MessageDigest.isEqual]; that is no promise about how long a comparison takes.
 * Every secret has the same hash, so a hash says nothing of the text, and a large map is not keyed by secrets.
 *
 * The text stays in memory as long as the secret does. A secret is not serializable. It is immutable.
 *
 * @param value the text, kept as it is; it may be empty.
 */
public class Secret(private val value: String) {

    /**
     * The secret's text. Hand it straight to what needs it: a text that was taken out is printed and logged like any
     * other.
     *
     * @return the text as it was given.
     */
    public fun expose(): String = value

    /**
     * Whether [other] is a secret of the same text.
     *
     * @param other what to compare with.
     * @return `true` for a [Secret] of the same text, else `false`; a `String` is never equal to a secret.
     */
    override fun equals(other: Any?): Boolean =
        other is Secret && MessageDigest.isEqual(value.toByteArray(), other.value.toByteArray())

    /**
     * The hash of every secret.
     *
     * @return one constant, whatever the text.
     */
    // One hash for every secret: a hash of the value would say something about it.
    override fun hashCode(): Int = 0

    /**
     * The mask that stands for the text.
     *
     * @return `Secret(***)`, whatever the text.
     */
    override fun toString(): String = "Secret(***)"
}
