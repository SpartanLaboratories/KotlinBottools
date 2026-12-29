package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * What is wrong with an argument a person gave to a command.
 *
 * It has seven kinds: [Missing], [Unparseable], [OutOfRange], [NotAChoice], [TooMany], [UnclosedQuote] and
 * [UnknownSubcommand].
 *
 * **Nothing a person typed is in it,** neither in the message nor in a property. The message is English and meant for a
 * log. A text for a person, in any language, is made from the properties.
 *
 * An instance is stackless, as every [BotToolsException] is. It is new for each failure and has no cause.
 *
 * @param message the failure's message.
 */
public sealed class ArgumentError(message: String) : BotToolsException(message) {

    /**
     * Nothing was given for an option that has nothing to stand in.
     *
     * @property option the option.
     */
    public class Missing internal constructor(public val option: OptionKey<*>) :
        ArgumentError("The option ${option.name} is missing")

    /**
     * What was given is no value of the option.
     *
     * @property option the option.
     * @property expected an English phrase for what was expected, such as "a whole number from 1 to 10". It holds the
     *   declared range of a number.
     * @property minimum the lowest number of the declared range, a `Long` or a `Double` as in [OutOfRange], or `null`
     *   where the option declares no range or takes no numbers.
     * @property maximum the highest number of the declared range, a `Long` or a `Double` as in [OutOfRange], or `null`
     *   where the option declares no range or takes no numbers.
     */
    public class Unparseable internal constructor(
        public val option: OptionKey<*>,
        public val expected: String,
        public val minimum: Number? = null,
        public val maximum: Number? = null,
    ) : ArgumentError("The option ${option.name} is not valid: expected $expected")

    /**
     * What was given is a value outside the option's bounds.
     *
     * @property option the option.
     * @property minimum the fewest characters of a text, as an `Int`; the lowest whole number, as a `Long`, also where
     *   the option yields an `Int`; or the lowest number, as a `Double`.
     * @property maximum the most characters of a text, as an `Int`; the highest whole number, as a `Long`, also where
     *   the option yields an `Int`; or the highest number, as a `Double`.
     */
    public class OutOfRange internal constructor(
        public val option: OptionKey<*>,
        public val minimum: Number,
        public val maximum: Number,
    ) : ArgumentError("The option ${option.name} is out of range: expected ${range(option.kind, minimum, maximum)}")

    /**
     * What was given is none of the option's choices.
     *
     * @property option the option.
     * @param choices the names of the choices, in declared order.
     */
    public class NotAChoice internal constructor(public val option: OptionKey<*>, choices: List<String>) :
        ArgumentError("The option ${option.name} is not valid" + oneOf(choices)) {

        /** The names of the option's choices, in declared order. The list cannot be changed. */
        public val choices: List<String> = Collections.unmodifiableList(choices.toList())
    }

    /**
     * More was given than the command takes.
     *
     * @property limit how many arguments the command takes at most.
     */
    public class TooMany internal constructor(public val limit: Int) :
        ArgumentError("Too many arguments were given: expected at most $limit")

    /** A quote was opened and never closed. */
    public class UnclosedQuote internal constructor() : ArgumentError("A quote is not closed")

    /**
     * What was given names no subcommand of the command.
     *
     * @param candidates the names it could have been, possibly none.
     */
    public class UnknownSubcommand internal constructor(candidates: List<String>) :
        ArgumentError("The subcommand is not known" + oneOf(candidates)) {

        /** The names it could have been, possibly none. The list cannot be changed. */
        public val candidates: List<String> = Collections.unmodifiableList(candidates.toList())
    }
}

private fun range(kind: OptionKind, minimum: Number, maximum: Number): String =
    if (kind == OptionKind.TEXT) "$minimum to $maximum characters" else "$minimum to $maximum"

private fun oneOf(names: List<String>): String =
    if (names.isEmpty()) "" else ": expected one of ${names.joinToString()}"
