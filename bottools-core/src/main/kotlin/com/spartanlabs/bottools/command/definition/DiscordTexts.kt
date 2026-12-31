package com.spartanlabs.bottools.command.definition

//region 2. Intended Function
import net.dv8tion.jda.api.interactions.commands.build.CommandData
//endregion

// JDA has the same two limits for a command, a group and an option alike.
private val NAME_LENGTHS: IntRange = 1..CommandData.MAX_NAME_LENGTH
private val DESCRIPTION_LENGTHS: IntRange = 1..CommandData.MAX_DESCRIPTION_LENGTH

// The pattern in Discord's documentation and JDA's own check. Each takes characters that the other refuses, so a name
// has to match both. Both match an empty name, which is left to its length.
//language=RegExp
private val DOCUMENTED_NAME = Regex("""[-_ʼ\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]*""")

// With (?U), \w takes the letters, the digits and the marks of every script, not of ASCII alone.
//language=RegExp
private val JDA_NAME = Regex("""(?U)[\w-]*""")

/**
 * What is wrong with the name of a command, a group or an option.
 *
 * @param subject what the name is, which starts each problem.
 * @param name the name, as it was declared.
 * @return a problem for each thing that Discord would refuse: the length, then the characters, then the case. It is
 *   empty for a name that Discord takes.
 */
internal fun nameProblems(subject: String, name: String): List<String> = listOfNotNull(
    lengthProblem(subject, name, NAME_LENGTHS),
    "$subject can hold only letters, digits, - and _"
        .takeUnless { DOCUMENTED_NAME.matches(name) && JDA_NAME.matches(name) },
    "$subject has to be in lower case".takeUnless { name == name.lowercase() },
)

/**
 * What is wrong with the description of a command, a group or an option.
 *
 * @param subject what the description is, which starts the problem.
 * @param description the description. It is measured as it is given, so the whitespace around it has to be gone.
 * @return the problem, or `null` for a description that Discord takes.
 */
internal fun descriptionProblem(subject: String, description: String): String? =
    lengthProblem(subject, description, DESCRIPTION_LENGTHS)

/**
 * What is wrong with the length of a text.
 *
 * @param subject what the text is, which starts the problem.
 * @param text the text to measure.
 * @param lengths the lengths it can have, in [characters].
 * @return the problem, or `null` for a text of such a length.
 */
internal fun lengthProblem(subject: String, text: String, lengths: IntRange): String? =
    "$subject is ${text.characters} characters long: it has to be ${lengths.first} to ${lengths.last}"
        .takeUnless { text.characters in lengths }

/**
 * How many characters Discord counts in a text: its code points. An emoji of one code point is one character, and one
 * put together from several is as many.
 */
internal val String.characters: Int get() = codePointCount(0, length)
