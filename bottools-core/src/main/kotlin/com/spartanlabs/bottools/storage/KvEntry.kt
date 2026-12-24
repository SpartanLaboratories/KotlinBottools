package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * One entry of a plugin, as a [PluginKvStore] keeps it: a key with its value.
 *
 * What the value holds is the plugin's choice, and it can be a secret. Neither this type nor a store's contract
 * encrypts it, and [InMemoryStorage] holds it as it was given.
 *
 * @property key the entry's key.
 * @property value the stored text: of any length, the empty text included, with no U+0000 and no unpaired surrogate.
 * @throws IllegalArgumentException if [value] breaks that rule; the message never holds it.
 */
public class KvEntry(
    public val key: KvKey,
    public val value: String,
) {

    init {
        StoredText.requireStorable(value, "An entry's value")
    }

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [KvEntry] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean = other is KvEntry && key == other.key && value == other.value

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int = Objects.hash(key, value)

    /**
     * The entry without its [value] and without its key's text: either can hold a secret and does not belong in a log.
     *
     * @return a text that holds the [key] as it prints itself.
     */
    override fun toString(): String = "KvEntry(key=$key)"
}
