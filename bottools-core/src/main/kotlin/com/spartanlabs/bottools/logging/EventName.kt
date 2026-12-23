package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.NameSyntax
//endregion

/**
 * The name of a logging event, such as `config.loaded`: a name in the grammar every BotTools name shares.
 *
 * The grammar: one or more segments joined by `.`, each a lowercase letter followed by lowercase letters and digits,
 * with single underscores allowed inside a segment, and the whole text at most 64 characters, dots included.
 * `config.loaded` and `config.unknown_key` are names; `Config.Loaded`, `2fast`, `a..b`, `a_` and `a__b` are not. The
 * grammar may loosen in a later release and never tighten.
 *
 * The constructor serves literals in code and throws [IllegalArgumentException] for a text outside the grammar. Data
 * enters only through [parse], never through the constructor.
 *
 * A module declares the names of its events in its own [EventCatalogue] and logs them through an [EventLog].
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @property value the text, in the grammar.
 * @throws IllegalArgumentException if [value] is outside the grammar; the message holds the grammar's phrase, never
 *   [value].
 */
@ExperimentalBotToolsApi
@JvmInline
public value class EventName(public val value: String) : Comparable<EventName> {

    init {
        NameSyntax.requireValid(value, NameSyntax.NAME_MAX_LENGTH)
    }

    /**
     * Orders by [value].
     *
     * @param other the name to compare with.
     * @return a negative number, zero or a positive number as this name sorts before, with or after [other].
     */
    override fun compareTo(other: EventName): Int = value.compareTo(other.value)

    /**
     * The text alone.
     *
     * @return [value], with nothing added.
     */
    override fun toString(): String = value

    /** Holds the key an event's name is logged under, and [parse], which makes a name from data. */
    @ExperimentalBotToolsApi
    public companion object {

        /** The key every event carries its name under, `event.name`. No field of an event can take it. */
        public const val KEY: String = "event.name"

        /**
         * Returns a [Result] holding the [EventName] for [text], or a failure; it never throws, for any [text].
         *
         * It does not trim and does not fold case: `" config"` and `"Config"` fail. A text outside the grammar is a
         * [Result.failure] holding a [ValueFormatException] whose `expected` is the grammar's phrase, the same one the
         * constructor's message carries and never the text.
         *
         * The call is pure: it holds no state and may be called from any thread concurrently.
         *
         * @param text the text to read.
         * @return `Result.success` of the name, or `Result.failure` of a [ValueFormatException].
         */
        public fun parse(text: String): Result<EventName> =
            NameSyntax.parse(text, NameSyntax.NAME_MAX_LENGTH) { EventName(it) }
    }
}
