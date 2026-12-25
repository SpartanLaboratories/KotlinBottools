package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * What a check across keys reports its problems to: the receiver of the rule given to [ConfigSchema.checking].
 *
 * A report serves the one run of its check. It is not thread-safe.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param subjects what a message calls the value of each key the check names, which says where the value came from.
 */
@ExperimentalBotToolsApi
public class ConfigReport internal constructor(private val subjects: Map<ConfigKey<*>, String>) {

    private val found = mutableListOf<ConfigProblem>()

    /** The problems reported so far, in their order. */
    internal val problems: List<ConfigProblem>
        get() = found

    /**
     * Reports that the value of [key] does not hold.
     *
     * @param key one of the keys the check names.
     * @param message what is wrong, such as `expected an even number`. It follows `<name> is not valid: `, is shown to
     *   the operator and must not hold a value.
     * @throws IllegalArgumentException if the check does not name [key].
     */
    public fun problem(key: ConfigKey<*>, message: String) {
        val subject = requireNotNull(subjects[key]) { "The key ${key.name} is not one of the keys the check names" }
        found += ConfigProblem(key.name, "$subject is not valid: $message")
    }
}
