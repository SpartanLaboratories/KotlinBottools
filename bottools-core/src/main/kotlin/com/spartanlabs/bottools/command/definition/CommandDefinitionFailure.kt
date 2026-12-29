package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * A definition of commands that cannot be used, with every problem found in it.
 *
 * Its message is a heading and a line for each problem, such as:
 *
 * ```text
 * The command definition has 2 problems:
 * - movie search (mybot): The command has no handler
 * - music (player): The group holds no command
 * ```
 *
 * A problem of no command has its plugin alone before the message.
 *
 * Equality is by the violations in their order. An instance is stackless and has no cause.
 *
 * @param violations what is wrong, one or more, in the order of the definition.
 */
public class CommandDefinitionFailure internal constructor(
    violations: List<CommandViolation>,
) : BotToolsException(listing(violations)) {

    /** What is wrong, in the order of the definition: one or more, in a list that cannot be changed. */
    public val violations: List<CommandViolation> = Collections.unmodifiableList(violations.toList())

    /**
     * Whether [other] is a failure of the same violations in the same order.
     *
     * @param other what to compare with.
     * @return `true` for a [CommandDefinitionFailure] with equal [violations], else `false`.
     */
    override fun equals(other: Any?): Boolean = other is CommandDefinitionFailure && violations == other.violations

    /**
     * A hash of the violations.
     *
     * @return the same hash for equal failures.
     */
    override fun hashCode(): Int = violations.hashCode()
}

private fun listing(violations: List<CommandViolation>): String {
    val heading = if (violations.size == 1) "1 problem" else "${violations.size} problems"
    return violations.joinToString(separator = "", prefix = "The command definition has $heading:") { "\n- ${it.line}" }
}

private val CommandViolation.line: String
    get() = if (path == null) "$plugin: $message" else "$path ($plugin): $message"
