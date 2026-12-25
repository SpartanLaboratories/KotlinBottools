package com.spartanlabs.testing.support.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.config.ConfigFailure
import com.spartanlabs.bottools.config.ConfigProblem
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertIs
//endregion

/** The prefix the configuration tests read under. */
internal const val PREFIX: String = "BOT"

/**
 * The problems of the [ConfigFailure] this result holds; the test fails when it holds anything else.
 *
 * @return the problems, in the order the failure lists them.
 */
internal fun Result<*>.problems(): List<ConfigProblem> = assertIs<ConfigFailure>(exceptionOrNull()).problems

/**
 * The messages of [problems]; the test fails when this result holds no [ConfigFailure].
 *
 * @return one message for each problem, in the order of the problems.
 */
internal fun Result<*>.messages(): List<String> = problems().map { it.message }
