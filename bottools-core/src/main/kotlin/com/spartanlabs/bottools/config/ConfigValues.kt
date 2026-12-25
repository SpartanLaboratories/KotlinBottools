package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * What a read took, by key.
 *
 * [ConfigSchema.read] returns the values of every key of its schema. A check is given the values of the keys it names.
 * The values are immutable.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param values each key's value, made by that key's parser, or the key's default.
 */
@ExperimentalBotToolsApi
public class ConfigValues internal constructor(private val values: Map<ConfigKey<*>, Any>) {

    /**
     * The value of [key].
     *
     * @param T the type of the key's value.
     * @param key the very key that was declared in the schema; another key of the same name is another key.
     * @return the value that was read, or the key's default when it was not set.
     * @throws IllegalArgumentException if these values are not of [key]: the schema that was read does not hold it, or
     *   the check does not name it.
     */
    public operator fun <T : Any> get(key: ConfigKey<T>): T {
        val value = requireNotNull(values[key]) { "The key ${key.name} is not one of the keys these values are of" }
        // The value was made by this very key's parser, or is its default: keys compare by identity.
        @Suppress("UNCHECKED_CAST")
        return value as T
    }
}
