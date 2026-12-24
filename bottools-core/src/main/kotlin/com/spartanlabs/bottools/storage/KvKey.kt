package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * The key of one entry of a plugin in a [PluginKvStore]. One [text] under each plugin and owner is an entry of its own.
 *
 * A key is also the position of a scan: a scan goes on after the key of the last entry it returned.
 *
 * @property plugin the plugin that owns the entry.
 * @property owner who the entry belongs to within the plugin.
 * @property text the plugin's own name for the entry, free text and not a name in the names' grammar, because a plugin
 *   can build it from ids: 1 to 256 characters, counted as Unicode code points, with no U+0000 and no unpaired
 *   surrogate.
 * @throws IllegalArgumentException if [text] breaks that rule; the message never holds it.
 */
public class KvKey(
    public val plugin: PluginId,
    public val owner: KvOwner,
    public val text: String,
) {

    init {
        StoredText.requireKey(text, "A key's text")
    }

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [KvKey] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean =
        other is KvKey && plugin == other.plugin && owner == other.owner && text == other.text

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int = Objects.hash(plugin, owner, text)

    /**
     * The key without its [text], which can hold a secret and does not belong in a log.
     *
     * @return a text that holds every property but [text].
     */
    override fun toString(): String = "KvKey(plugin=$plugin, owner=$owner)"
}
