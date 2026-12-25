package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * One rule across the keys it names. The rule sees and reports those keys alone.
 *
 * @param keys the keys the rule names.
 * @param rule reports what does not hold among their values.
 */
@OptIn(ExperimentalBotToolsApi::class)
internal class ConfigCheck(
    private val keys: Set<ConfigKey<*>>,
    private val rule: ConfigReport.(ConfigValues) -> Unit,
) {

    /**
     * Runs the rule when every key it names has a value. An exception the rule throws leaves this function.
     *
     * @param taken the keys of the read that have a value.
     * @return what the rule reported, in its order; nothing when a key it names has no value.
     */
    fun problemsIn(taken: Map<ConfigKey<*>, Resolution.Taken>): List<ConfigProblem> {
        val named = taken.filterKeys(keys::contains)
        if (named.size < keys.size) return emptyList()

        val report = ConfigReport(named.mapValues { (_, resolution) -> resolution.subject })
        report.rule(ConfigValues(named.mapValues { (_, resolution) -> resolution.value }))
        return report.problems
    }
}
