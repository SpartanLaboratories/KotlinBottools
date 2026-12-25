package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * A configuration that cannot be used, with everything that is wrong with it.
 *
 * Its message lists every problem, one to a line, and can be shown to an operator as it is:
 *
 * ```text
 * The configuration has 2 problems:
 * - MYBOT_SHARDING_TOTAL is not valid: expected auto, or a positive whole number
 * - MYBOT_JOBS_ENABLED is not valid: expected true or false
 * ```
 *
 * Neither the message nor a problem holds the text that was read for a key. What was expected can follow from the value
 * of another key: a shard range is held to the ids that the shard total leaves. Equality is by the problems.
 *
 * @param problems what is wrong, one problem or more; the list is copied.
 */
public class ConfigFailure internal constructor(problems: List<ConfigProblem>) : BotToolsException(listing(problems)) {

    /**
     * What is wrong, one problem or more: those of the keys in the order the keys are declared, then those of the
     * checks. The list cannot be changed.
     */
    public val problems: List<ConfigProblem> = Collections.unmodifiableList(problems.toList())

    /**
     * Whether [other] is a failure of the same problems in the same order.
     *
     * @param other what to compare with.
     * @return `true` for a [ConfigFailure] with equal [problems], else `false`.
     */
    override fun equals(other: Any?): Boolean = other is ConfigFailure && problems == other.problems

    /**
     * A hash of the problems, in their order.
     *
     * @return the same hash for equal failures.
     */
    override fun hashCode(): Int = problems.hashCode()
}

private fun listing(problems: List<ConfigProblem>): String {
    val heading = if (problems.size == 1) "1 problem" else "${problems.size} problems"
    return problems.joinToString(separator = "", prefix = "The configuration has $heading:") { "\n- ${it.message}" }
}
