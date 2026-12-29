package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.OptionalOption
//endregion

/**
 * The values bound for one invocation, by their option.
 *
 * @param values one entry for each option the command declares, the absent ones included: what binding that very option
 *   gave.
 */
internal class BoundArguments(private val values: Map<OptionKey<*>, Result<Any>>) {

    /**
     * The value of an option that always has one. A binding that failed is thrown as the failure it holds.
     *
     * @param T the type of the option's value.
     * @param option the option.
     * @return its value.
     * @throws IllegalArgumentException if there is no entry for [option].
     */
    operator fun <T : Any> get(option: Option<T>): T = bound(option).getOrThrow()

    /**
     * The value of an option that may be absent.
     *
     * @param T the type of the option's value.
     * @param option the option.
     * @return what binding it gave: its value, or the failure.
     * @throws IllegalArgumentException if there is no entry for [option].
     */
    fun <T : Any> optional(option: OptionalOption<T>): Result<T> = bound(option)

    private fun <T : Any> bound(option: OptionKey<T>): Result<T> {
        val value = requireNotNull(values[option]) { "The option ${option.name} is not declared by this command" }
        // The value was read by this very option: keys compare by identity.
        @Suppress("UNCHECKED_CAST")
        return value as Result<T>
    }
}
