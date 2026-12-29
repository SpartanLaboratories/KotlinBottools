package com.spartanlabs.bottools.command

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * The words that name a command, from the top down: one for a command at the top, and one more for each level below it.
 *
 * A path has one word or more. The words are taken as they are given: nothing checks that Discord would take them as
 * names. Equality is by the words. A path is immutable.
 */
public class CommandPath private constructor(words: List<String>) {

    /**
     * Makes the path of a command. The words are copied, and not checked.
     *
     * @param command the name at the top.
     * @param below the names below it, from the top down. None for a command at the top.
     */
    public constructor(command: String, vararg below: String) : this(listOf(command) + below)

    /** The words, from the top down: one or more, in a list that cannot be changed. */
    public val words: List<String> = Collections.unmodifiableList(words)

    /**
     * The path one word further down. This path stays as it is.
     *
     * @param name the word to add.
     * @return a new path.
     */
    internal operator fun plus(name: String): CommandPath = CommandPath(words + name)

    /**
     * Compares by the words, so the path of the one word `a b` is not the path of `a` and `b`, though both print `a b`.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is a [CommandPath] of the same words in the same order.
     */
    override fun equals(other: Any?): Boolean = other is CommandPath && words == other.words

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of [words].
     */
    override fun hashCode(): Int = words.hashCode()

    /**
     * The words, with a space between them.
     *
     * @return a text such as `movie search`.
     */
    override fun toString(): String = words.joinToString(" ")
}
