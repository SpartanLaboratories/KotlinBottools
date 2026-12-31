package com.spartanlabs.bottools.command.option

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * One of the values an option is limited to: the name a person sees and may type, and the value the command gets.
 *
 * One type serves every option that takes choices, an option of an application's own type included:
 *
 * ```kotlin
 * enum class Units { Metric, Imperial }
 *
 * val units = textOption(
 *     "units",
 *     "The units",
 *     TextCodecs.enumeration(Units.entries),
 *     choices = Units.entries.map { Choice(it.name, it) },
 * )
 * ```
 *
 * Two choices are equal when their names and their values are.
 *
 * @param T the type of the option's value.
 * @param name what a person sees and may type. The whitespace around it is left out.
 * @property value what the command gets, an immutable value: every invocation gets the same instance.
 */
public class Choice<out T : Any>(name: String, public val value: T) {

    /** What a person sees and may type, in any ASCII case, without the whitespace around it. */
    public val name: String = name.trim()

    /**
     * Compares by [name] and [value].
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [Choice] with an equal name and an equal value.
     */
    override fun equals(other: Any?): Boolean = other is Choice<*> && name == other.name && value == other.value

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of [name] and [value].
     */
    override fun hashCode(): Int = Objects.hash(name, value)

    /**
     * The choice, for a log or a test.
     *
     * @return `Choice(name=<name>, value=<value>)`.
     */
    override fun toString(): String = "Choice(name=$name, value=$value)"
}
