package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.UserId
//endregion

/**
 * What an option was declared with.
 *
 * @param T the type of the option's value.
 * @property name the declared name.
 * @param description the declared description. The whitespace around it is left out.
 * @property values which values the option takes, and how they are read.
 * @property choices the values it is limited to, or an empty list.
 * @property fallback what holds when nothing is given.
 */
internal class OptionSpec<T : Any>(
    val name: String,
    description: String,
    val values: OptionValues<T>,
    val choices: List<Choice<T>> = emptyList(),
    val fallback: Fallback<T> = Fallback.None,
) {

    /** What the option is for, without the whitespace around it. */
    val description: String = description.trim()

    /**
     * Whether the default, where there is one, is a value a person could give: one of the choices, or, without choices,
     * a value inside the bounds. A value that a parser reads has no bounds to test, so there it is `true` for any.
     */
    val holdsDefault: Boolean
        get() {
            val default = (fallback as? Fallback.Default<T>)?.value ?: return true
            return if (choices.isEmpty()) values.holds(default) else choices.any { it.value == default }
        }

    /**
     * The same with another [fallback]. This one stays as it is.
     *
     * @param fallback what holds when nothing is given.
     * @return a new one.
     */
    fun copy(fallback: Fallback<T>): OptionSpec<T> = OptionSpec(name, description, values, choices, fallback)
}

/**
 * What an option gives when nothing was given for it.
 *
 * @param T the type of the option's value.
 */
internal sealed interface Fallback<out T : Any> {

    /**
     * The value that stands in for one invocation.
     *
     * @param invoker who invoked the command.
     * @return the value, or `null` when nothing stands in.
     */
    fun value(invoker: UserId): T?

    /** Nothing stands in. */
    data object None : Fallback<Nothing> {
        override fun value(invoker: UserId): Nothing? = null
    }

    /** The person who invoked the command stands in. */
    data object Invoker : Fallback<UserId> {
        override fun value(invoker: UserId): UserId = invoker
    }

    /**
     * A declared default stands in, whoever invoked the command.
     *
     * @param T the type of the option's value.
     * @property value the default.
     */
    data class Default<out T : Any>(val value: T) : Fallback<T> {
        override fun value(invoker: UserId): T = value
    }
}
