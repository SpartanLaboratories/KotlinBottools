package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.SettingKey
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * One setting of a guild, as a [GuildSettingStore] keeps it: its value is text.
 *
 * @property guild the guild the setting is of.
 * @property key which setting it is.
 * @property value the stored text: of any length, the empty text included, with no U+0000 and no unpaired surrogate.
 * @throws IllegalArgumentException if [value] breaks that rule; the message never holds it.
 */
public class GuildSetting(
    public val guild: GuildId,
    public val key: SettingKey,
    public val value: String,
) {

    init {
        StoredText.requireStorable(value, "A setting's value")
    }

    /**
     * Compares by every property.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [GuildSetting] whose properties all equal this one's.
     */
    override fun equals(other: Any?): Boolean = other is GuildSetting &&
        guild == other.guild && key == other.key && value == other.value

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of every property.
     */
    override fun hashCode(): Int = Objects.hash(guild, key, value)

    /**
     * The setting without its [value], which can hold anything a guild entered and does not belong in a log.
     *
     * @return a text that holds every property but [value].
     */
    override fun toString(): String = "GuildSetting(guild=$guild, key=$key)"
}
