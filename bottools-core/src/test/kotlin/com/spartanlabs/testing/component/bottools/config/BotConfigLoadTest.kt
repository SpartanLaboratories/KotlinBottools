package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.BotConfig
import com.spartanlabs.bottools.config.CommandRegistration
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.config.PrivilegedIntents.GUILD_MEMBERS
import com.spartanlabs.bottools.config.PrivilegedIntents.GUILD_PRESENCES
import com.spartanlabs.bottools.config.PrivilegedIntents.MESSAGE_CONTENT
import com.spartanlabs.bottools.config.Secret
import com.spartanlabs.bottools.config.ShardSelection
import com.spartanlabs.bottools.config.ShardTotal
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.testing.support.bottools.config.messages
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.milliseconds
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertSame
//endregion

/**
 * Component tests - [BotConfig.load] and [BotConfig.from]: each key by each of its names, what each key accepts and
 * refuses, and the prefix.
 */
@OptIn(ExperimentalBotToolsApi::class)
class BotConfigLoadTest {

    // One reading of one key: its two names, the text, and what the text changes in a configuration of defaults.
    private class Case(
        val variable: String,
        val property: String,
        val text: String,
        val change: BotConfig.Builder.() -> Unit,
    )

    // The texts one key refuses, and the phrase it refuses them with.
    private class Refusal(val variable: String, val phrase: String, vararg val texts: String)

    private val cases = listOf(
        Case("BOT_SHARDING_TOTAL", "bot.sharding.total", "16") { shardTotal = ShardTotal.Fixed(16) },
        Case("BOT_SHARDING_TOTAL", "bot.sharding.total", "AUTO") { },
        Case(
            "BOT_INTENTS_PRIVILEGED",
            "bot.intents.privileged",
            "Guild_Members, GUILD_PRESENCES,message_content,GUILD_MEMBERS",
        ) { allowedPrivilegedIntents = setOf(GUILD_MEMBERS, GUILD_PRESENCES, MESSAGE_CONTENT) },
        Case("BOT_TYPED_GUILD_PREFIX", "bot.typed.guild-prefix", "yes") { barePrefixInGuilds = true },
        Case("BOT_COMMANDS_REGISTRATION", "bot.commands.registration", "42") {
            commandRegistration = CommandRegistration.Guild(GuildId(42))
        },
        Case("BOT_COMMANDS_REGISTRATION", "bot.commands.registration", "Global") { },
        Case("BOT_SHUTDOWN_GRACE", "bot.shutdown.grace", "1m") { shutdownGrace = 1.minutes },
        Case("BOT_SHUTDOWN_CANCEL_TIMEOUT", "bot.shutdown.cancel-timeout", "1ms") { cancelTimeout = 1.milliseconds },
        Case("BOT_SHUTDOWN_JDA_TIMEOUT", "bot.shutdown.jda-timeout", "PT30S") { jdaShutdownTimeout = 30.seconds },
        Case("BOT_STARTUP_READY_TIMEOUT", "bot.startup.ready-timeout", "1d") { readyTimeout = 1.days },
        Case("BOT_JOBS_ENABLED", "bot.jobs.enabled", "off") { jobsEnabled = false },
        Case("BOT_ERASURE_ON_GUILD_LEAVE", "bot.erasure.on-guild-leave", "true") { eraseOnGuildLeave = true },
    )

    // The \u escapes are non-ASCII look-alikes: a no-break space, an o with two dots, an en dash and a dotless i. The
    // last three make a text that reads much like a valid one. Each text must still be refused.
    private val refusals = listOf(
        Refusal("BOT_TOKEN", "text with no whitespace", "a b", "a\tb", "a\u00A0b"),
        Refusal(
            "BOT_SHARDING_TOTAL",
            "auto, or a positive whole number",
            "0", "-1", "1.5", "many", "2147483648", "aut\u00F6",
        ),
        Refusal(
            "BOT_SHARDING_RANGE",
            "two shard ids written first-last, or one shard id",
            "1-", "-1", "1-2-3", "a", "1..2", "0\u20133",
        ),
        Refusal(
            "BOT_INTENTS_PRIVILEGED",
            "a list of any of GUILD_MEMBERS, GUILD_PRESENCES, MESSAGE_CONTENT",
            "GUILD_BANS", "GUILD_MEMBERS,", "GUILD_MEMBERS;MESSAGE_CONTENT", "gu\u0131ld_members",
        ),
        Refusal("BOT_TYPED_GUILD_PREFIX", "true or false", "maybe"),
        Refusal("BOT_COMMANDS_REGISTRATION", "global, or a guild id", "0", "everywhere", "-1"),
        Refusal(
            "BOT_SHUTDOWN_GRACE",
            "a duration from 1ms to 1d",
            "0s", "-1s", "Infinity", "10", "999us", "1d 1ms",
        ),
        Refusal("BOT_SHUTDOWN_CANCEL_TIMEOUT", "a duration from 1ms to 1d", "soon"),
        Refusal("BOT_SHUTDOWN_JDA_TIMEOUT", "a duration from 1ms to 1d", "soon"),
        Refusal("BOT_STARTUP_READY_TIMEOUT", "a duration from 1ms to 1d", "soon"),
        Refusal("BOT_JOBS_ENABLED", "true or false", "2"),
        Refusal("BOT_ERASURE_ON_GUILD_LEAVE", "true or false", "2"),
    )

    @Test
    fun `each key is read by its variable and by its property name`() {
        cases.forEach { case ->
            val expected = BotConfig.Builder(Secret("t")).apply(case.change).build().getOrThrow()

            val byVariable = load(case.variable to case.text)
            val byProperty = load(properties = mapOf(case.property to case.text))

            assertEquals(expected, byVariable.getOrThrow(), "${case.variable} ${case.text}")
            assertEquals(expected, byProperty.getOrThrow(), "${case.property} ${case.text}")
        }
    }

    @Test
    fun `a shard range is read with its total`() {
        val ranges = mapOf(
            "0-3" to ShardSelection.Range(0, 3),
            "2" to ShardSelection.Range(2, 2),
            " 1 - 2 " to ShardSelection.Range(1, 2),
        )

        ranges.forEach { (text, range) ->
            val total = mapOf("bot.sharding.total" to "4")
            val byVariable = load("BOT_SHARDING_RANGE" to text, properties = total)
            val byProperty = load(properties = total + ("bot.sharding.range" to text))

            assertEquals(range, byVariable.getOrThrow().shardSelection, "BOT_SHARDING_RANGE $text")
            assertEquals(range, byProperty.getOrThrow().shardSelection, "bot.sharding.range $text")
        }
    }

    @Test
    fun `a load with a token alone is a build with a token alone`() {
        assertEquals(BotConfig.Builder(Secret("t")).build(), load("BOT_TOKEN" to " t "))
    }

    @Test
    fun `each key says what it expects`() {
        refusals.forEach { refusal ->
            refusal.texts.forEach { text ->
                assertEquals(
                    listOf("${refusal.variable} is not valid: expected ${refusal.phrase}"),
                    load(refusal.variable to text).messages(),
                    "${refusal.variable} $text",
                )
            }
        }
    }

    @Test
    fun `a range is judged only beside a valid total`() {
        assertEquals(
            listOf(
                "BOT_SHARDING_RANGE is not valid: expected a fixed shard total beside a shard range, and ids from 0 " +
                    "to one below that total, the lower one first",
            ),
            load("BOT_SHARDING_RANGE" to "0-1").messages(),
        )
        assertEquals(
            listOf("BOT_SHARDING_RANGE is not valid: expected shard ids from 0 to 1, the lower one first"),
            load("BOT_SHARDING_RANGE" to "1-0", "BOT_SHARDING_TOTAL" to "2").messages(),
        )
        assertEquals(
            listOf("BOT_SHARDING_TOTAL is not valid: expected auto, or a positive whole number"),
            load("BOT_SHARDING_RANGE" to "0-1", "BOT_SHARDING_TOTAL" to "0").messages(),
        )
    }

    @Test
    fun `a prefix outside its form throws`() {
        listOf("", "bot", "BOT_", "_BOT", "MY__BOT", "MY-BOT", "1BOT", "MY_1").forEach { prefix ->
            assertFailsWith<IllegalArgumentException>(prefix) { BotConfig.load(prefix, emptyMap(), emptyMap()) }
        }
        listOf("B", "BOT", "MY_BOT", "BOT2").forEach { prefix ->
            assertEquals(1, BotConfig.load(prefix, emptyMap(), emptyMap()).messages().size, prefix)
        }
    }

    @Test
    fun `from takes the library's values only from a read that held its keys`() {
        val own = ConfigKey.secret("own")
        val alone = ConfigSchema.of(own).read(ConfigInputs("BOT", mapOf("BOT_OWN" to "x"), emptyMap()))
        val joined = (BotConfig.keys + ConfigSchema.of(own))
            .read(ConfigInputs("BOT", mapOf("BOT_OWN" to "x", "BOT_TOKEN" to "t"), emptyMap()))
            .getOrThrow()

        assertFailsWith<IllegalArgumentException> { BotConfig.from(alone.getOrThrow()) }
        assertEquals(BotConfig.Builder(Secret("t")).build().getOrThrow(), BotConfig.from(joined))
        assertEquals(Secret("x"), joined[own])
    }

    @Test
    fun `the library's keys are the same schema at every call`() {
        assertSame(BotConfig.keys, BotConfig.keys)
    }

    //region Helpers
    // A load of a valid token and the given variables, the last of which wins.
    private fun load(
        vararg variables: Pair<String, String>,
        properties: Map<String, String> = emptyMap(),
    ): Result<BotConfig> = BotConfig.load("BOT", mapOf("BOT_TOKEN" to "t") + variables, properties)
    //endregion
}
