package com.spartanlabs.testing.deterministic.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.config.BotConfig
import com.spartanlabs.bottools.config.BotConfigRules
import com.spartanlabs.bottools.config.Secret
import com.spartanlabs.bottools.config.ShardSelection
import com.spartanlabs.bottools.config.ShardTotal
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.milliseconds
import kotlin.time.Duration.Companion.nanoseconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertNull
//endregion

/** Deterministic tests - the edges of each rule of a [BotConfig]. */
class BotConfigRulesDeterministicTest {

    @Test
    fun `a timeout is from one millisecond to one day`() {
        listOf(1.milliseconds, 1.milliseconds + 1.nanoseconds, 1.days).forEach { value ->
            assertNull(BotConfigRules.timeout(value), "$value")
        }
        listOf(
            1.milliseconds - 1.nanoseconds,
            Duration.ZERO,
            (-1).milliseconds,
            1.days + 1.milliseconds,
            Duration.INFINITE,
            -Duration.INFINITE,
        ).forEach { value -> assertEquals("a duration from 1ms to 1d", BotConfigRules.timeout(value), "$value") }
    }

    @Test
    fun `a range lies inside its total, the lower id first`() {
        val max = Int.MAX_VALUE

        listOf(Triple(0, 0, 1), Triple(0, 3, 4), Triple(3, 3, 4), Triple(0, max - 1, max)).forEach { case ->
            assertNull(ruleOf(case), "$case")
        }
        listOf(Triple(0, 1, 1), Triple(-1, 0, 4), Triple(2, 1, 4), Triple(4, 4, 4), Triple(-2, -1, 4)).forEach { case ->
            assertNotNull(ruleOf(case), "$case")
        }
        listOf(ShardTotal.Recommended, ShardTotal.Fixed(1)).forEach { total ->
            assertNull(BotConfigRules.shardSelection(ShardSelection.All, total), "$total")
        }
    }

    @Test
    fun `a total, a token and the intents have their edges`() {
        listOf(ShardTotal.Recommended, ShardTotal.Fixed(1), ShardTotal.Fixed(Int.MAX_VALUE)).forEach { total ->
            assertNull(BotConfigRules.shardTotal(total), "$total")
        }
        listOf(ShardTotal.Fixed(0), ShardTotal.Fixed(Int.MIN_VALUE)).forEach { total ->
            assertNotNull(BotConfigRules.shardTotal(total), "$total")
        }

        assertNull(BotConfigRules.token(Secret("a.b-c_1")))
        listOf("", " ", "a b", "a\n", "\u2003a").forEach { text ->
            assertNotNull(BotConfigRules.token(Secret(text)), "a token of ${text.length} characters: <$text>")
        }

        listOf(emptySet(), setOf("GUILD_MEMBERS", "GUILD_PRESENCES", "MESSAGE_CONTENT")).forEach { names ->
            assertNull(BotConfigRules.allowedPrivilegedIntents(names), "$names")
        }
        listOf(setOf("GUILD_MEMBERS", "guild_presences"), setOf("")).forEach { names ->
            assertNotNull(BotConfigRules.allowedPrivilegedIntents(names), "$names")
        }
    }

    //region Helpers
    // What the rule says of a range from the first to the second number under a total of the third.
    private fun ruleOf(case: Triple<Int, Int, Int>): String? {
        val (first, last, total) = case
        return BotConfigRules.shardSelection(ShardSelection.Range(first, last), ShardTotal.Fixed(total))
    }
    //endregion
}
