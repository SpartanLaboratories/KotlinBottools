package com.spartanlabs.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

/**
 * The kind of a subscription, such as `dota2.matches`: a name in the grammar every BotTools name shares.
 *
 * The grammar: one or more segments joined by `.`, each a lowercase letter followed by lowercase letters and digits,
 * with single underscores allowed inside a segment, and the whole text at most 64 characters, dots included. `dota2`,
 * `dota2.matches` and `default_role` are names; `Dota2`, `2fast`, `a..b`, `a_` and `a__b` are not. The grammar may
 * loosen in a later release and never tighten, because a stored name that no longer parses is unreadable.
 *
 * The constructor serves literals in code and throws [IllegalArgumentException] for a text outside the grammar. Data,
 * such as a stored row, a typed command or an import, enters through [parse], never through the constructor: a value
 * class's check runs only through its constructor, and reflection, a mock or generated code can skip it.
 *
 * Core defines no subscription kind. The module that polls a kind defines its constant, see [Companion].
 *
 * @property value the text, in the grammar. By convention its first segment is the owner's (`dota2.matches`,
 *   `reactionroles.default_role`), a convention the runtime's registry can check and the grammar does not.
 * @throws IllegalArgumentException if [value] is outside the grammar; the message holds the grammar's phrase, never
 *   [value].
 */
@JvmInline
public value class SubscriptionKind(public val value: String) : Comparable<SubscriptionKind> {

    init {
        NameSyntax.requireValid(value, NameSyntax.NAME_MAX_LENGTH)
    }

    /** Orders by [value]; for the grammar's ASCII-only text that is the UTF-8 byte order the storage ports pin. */
    override fun compareTo(other: SubscriptionKind): Int = value.compareTo(other.value)

    /** The text alone. */
    override fun toString(): String = value

    /**
     * The owner of a SubscriptionKind defines its constants here, and [parse] is the way in for data.
     *
     * A constant is an extension property on this companion in the module that owns the value. Kotlin allows no
     * initializer on an extension property, so it is written with a getter, and it is called with the class name as
     * qualifier:
     *
     * ```kotlin
     * public val SubscriptionKind.Companion.Dota2Matches: SubscriptionKind get() = SubscriptionKind("dota2.matches")
     *
     * val kind = SubscriptionKind.Dota2Matches
     * ```
     *
     * The owning module tests every constant it defines, because a literal outside the grammar throws when it is read.
     * A name derived from another, such as `"${game.value}.matches"`, goes through [parse], because the combined length
     * can pass 64 although both parts are valid.
     */
    public companion object {

        /**
         * Returns a [Result] holding the [SubscriptionKind] for [text], or a failure; it never throws, for any [text].
         *
         * This is the only way in for stored or typed data. It does not trim and does not fold case: `" dota2"` and
         * `"Dota2"` fail. A text outside the grammar is a [Result.failure] holding a [ValueFormatException] whose
         * `expected` is the grammar's phrase, the same one the constructor's message carries and never the text.
         *
         * Unlike the `parse` of the standard library, which throws, this returns a [Result].
         *
         * @param text the text to read, as stored or typed.
         * @return `Result.success` of the name, or `Result.failure` of a [ValueFormatException].
         */
        public fun parse(text: String): Result<SubscriptionKind> =
            NameSyntax.parse(text, NameSyntax.NAME_MAX_LENGTH) { SubscriptionKind(it) }
    }
}
