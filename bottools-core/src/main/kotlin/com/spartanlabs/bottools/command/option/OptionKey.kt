package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.UserId
//endregion

/**
 * One option of a command: an [Option], whose value is always there, or an [OptionalOption], whose value may be absent.
 *
 * It says what the option is called and which values it takes. It holds no value of an invocation.
 *
 * **Declare it once and share it,** as a `val` with an initializer, never as a property with a getter, which would make
 * another key at each read. One key can serve several commands.
 *
 * A key is immutable. Equality is identity, so two options declared alike are two keys.
 *
 * @param T the type of the option's value.
 */
public sealed class OptionKey<T : Any> {

    /** What the option was declared with. */
    internal abstract val spec: OptionSpec<T>

    /** The declared name. */
    public val name: String get() = spec.name

    /** The declared description, without the whitespace around it. */
    public val description: String get() = spec.description

    /** What the option's values are. */
    public val kind: OptionKind get() = spec.values.kind

    /** Whether the person has to give a value: it is always there, and nothing stands in for it. */
    internal val isRequired: Boolean get() = this is Option && spec.fallback == Fallback.None
}

/**
 * An option whose value is always there: what was given, or else the default or the invoking person.
 *
 * An option with neither is one the person has to give a value for. [default] adds a default, [orInvoker] makes the
 * invoking person stand in, and [optional] makes an option whose value may be absent.
 *
 * @param T the type of the option's value.
 * @property spec what the option was declared with.
 */
public class Option<T : Any> internal constructor(internal override val spec: OptionSpec<T>) : OptionKey<T>() {

    /**
     * The same option, whose value may be absent, with no default and no invoking person to stand in.
     *
     * This key stays as it is. The last call that says what holds when nothing is given decides.
     *
     * @return a new key.
     */
    public fun optional(): OptionalOption<T> = OptionalOption(spec.copy(fallback = Fallback.None))

    /**
     * The same option, with a value that holds when none is given.
     *
     * This key stays as it is. The last call that says what holds when nothing is given decides.
     *
     * @param value an immutable value that the option itself would take. Nothing is checked in the call, and every
     *   invocation gets the same instance.
     * @return a new key.
     */
    public fun default(value: T): Option<T> = Option(spec.copy(fallback = Fallback.Default(value)))

    /**
     * The option's name, with the default left out.
     *
     * @return `Option(<name>)`.
     */
    override fun toString(): String = "Option($name)"
}

/**
 * An option whose value may be absent. A default or the invoking person never stands in for it.
 *
 * @param T the type of the option's value.
 * @property spec what the option was declared with.
 */
public class OptionalOption<T : Any> internal constructor(
    internal override val spec: OptionSpec<T>,
) : OptionKey<T>() {

    /**
     * The option's name.
     *
     * @return `OptionalOption(<name>)`.
     */
    override fun toString(): String = "OptionalOption($name)"
}

/**
 * The same option, whose value is the invoking person when none is given.
 *
 * This key stays as it is. The last call that says what holds when nothing is given decides.
 *
 * @receiver an option that takes a person.
 * @return a new key.
 */
public fun Option<UserId>.orInvoker(): Option<UserId> = Option(spec.copy(fallback = Fallback.Invoker))
