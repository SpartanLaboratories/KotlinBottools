package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.config.BotConfig
import com.spartanlabs.bottools.config.CommandRegistration
import com.spartanlabs.bottools.config.PrivilegedIntents.GUILD_MEMBERS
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
import kotlin.time.Duration
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotEquals
//endregion

/**
 * Component tests - [BotConfig] made in code: its defaults, its equality and printed text, the rules of `build` and the
 * values it holds.
 */
class BotConfigTest {

    // One change for each property. A shard range needs a fixed total, so the third changes two.
    private val changes: List<BotConfig.Builder.() -> Unit> = listOf(
        { token = Secret("another.token") },
        { shardTotal = ShardTotal.Fixed(1) },
        {
            shardTotal = ShardTotal.Fixed(2)
            shardSelection = ShardSelection.Range(0, 1)
        },
        { allowedPrivilegedIntents = setOf(GUILD_MEMBERS) },
        { barePrefixInGuilds = true },
        { commandRegistration = CommandRegistration.Guild(GuildId(7)) },
        { shutdownGrace = 1.seconds },
        { cancelTimeout = 1.seconds },
        { jdaShutdownTimeout = 1.seconds },
        { readyTimeout = 1.seconds },
        { jobsEnabled = false },
        { eraseOnGuildLeave = true },
    )

    @Test
    fun `every field but the token has a default`() {
        val config = built()

        assertEquals("a.token", config.token.expose())
        assertEquals(ShardTotal.Recommended, config.shardTotal)
        assertEquals(ShardSelection.All, config.shardSelection)
        assertEquals(emptySet(), config.allowedPrivilegedIntents)
        assertEquals(false, config.barePrefixInGuilds)
        assertEquals(CommandRegistration.Global, config.commandRegistration)
        assertEquals(10.seconds, config.shutdownGrace)
        assertEquals(5.seconds, config.cancelTimeout)
        assertEquals(10.seconds, config.jdaShutdownTimeout)
        assertEquals(2.minutes, config.readyTimeout)
        assertEquals(true, config.jobsEnabled)
        assertEquals(false, config.eraseOnGuildLeave)
    }

    @Test
    fun `configurations are equal when every field is`() {
        changes.forEachIndexed { index, change ->
            assertEquals(built(change), built(change), "change $index")
            assertEquals(built(change).hashCode(), built(change).hashCode(), "change $index")
        }

        assertEquals(13, (changes.map { built(it) } + built()).toSet().size)
        assertNotEquals(built { shardTotal = ShardTotal.Fixed(2) }, built(changes[2]))
    }

    @Test
    fun `the printed text shows every field and masks the token`() {
        val config = built {
            shardTotal = ShardTotal.Fixed(4)
            shardSelection = ShardSelection.Range(0, 1)
            allowedPrivilegedIntents = setOf(GUILD_MEMBERS)
            commandRegistration = CommandRegistration.Guild(GuildId(7))
        }

        assertEquals(
            "BotConfig(token=Secret(***), shardTotal=Fixed(count=4), shardSelection=Range(first=0, last=1), " +
                "allowedPrivilegedIntents=[GUILD_MEMBERS], barePrefixInGuilds=false, " +
                "commandRegistration=Guild(guild=7), shutdownGrace=10s, cancelTimeout=5s, jdaShutdownTimeout=10s, " +
                "readyTimeout=2m, jobsEnabled=true, eraseOnGuildLeave=false)",
            config.toString(),
        )
    }

    @Test
    fun `a build reports every rule that is broken, in the order of the fields`() {
        val refused = BotConfig.Builder(Secret("")).apply {
            shardTotal = ShardTotal.Fixed(0)
            shardSelection = ShardSelection.Range(3, 1)
            allowedPrivilegedIntents = setOf("guild_members")
            shutdownGrace = Duration.ZERO
            cancelTimeout = (-1).seconds
            jdaShutdownTimeout = Duration.INFINITE
            readyTimeout = 2.days
        }.build()

        assertEquals(
            listOf(
                "token is not valid: expected text with no whitespace",
                "sharding.total is not valid: expected auto, or a positive whole number",
                "intents.privileged is not valid: expected a list of any of GUILD_MEMBERS, GUILD_PRESENCES, " +
                    "MESSAGE_CONTENT",
                "shutdown.grace is not valid: expected a duration from 1ms to 1d",
                "shutdown.cancel-timeout is not valid: expected a duration from 1ms to 1d",
                "shutdown.jda-timeout is not valid: expected a duration from 1ms to 1d",
                "startup.ready-timeout is not valid: expected a duration from 1ms to 1d",
            ),
            refused.messages(),
        )
    }

    @Test
    fun `a range is held to a total that is itself valid`() {
        assertEquals(
            listOf(
                "sharding.range is not valid: expected a fixed shard total beside a shard range, and ids from 0 to " +
                    "one below that total, the lower one first",
            ),
            messagesOf(ShardTotal.Recommended, ShardSelection.Range(0, 1)),
        )
        assertEquals(
            listOf("sharding.range is not valid: expected shard ids from 0 to 3, the lower one first"),
            messagesOf(ShardTotal.Fixed(4), ShardSelection.Range(1, 4)),
        )
    }

    @Test
    fun `a configuration keeps what the builder held when it was built`() {
        val intents = mutableSetOf(GUILD_MEMBERS, MESSAGE_CONTENT)
        val builder = BotConfig.Builder(Secret("a.token")).apply { allowedPrivilegedIntents = intents }
        val config = builder.build().getOrThrow()

        builder.jobsEnabled = false
        intents.clear()

        assertEquals(true, config.jobsEnabled)
        assertEquals(setOf(GUILD_MEMBERS, MESSAGE_CONTENT), config.allowedPrivilegedIntents)
        assertFailsWith<UnsupportedOperationException> {
            (config.allowedPrivilegedIntents as MutableSet<String>).clear()
        }
        assertEquals(false, builder.build().getOrThrow().jobsEnabled)
    }

    @Test
    fun `the sealed values are equal by what they hold`() {
        val printed = listOf(
            ShardTotal.Recommended to "Recommended",
            ShardTotal.Fixed(1) to "Fixed(count=1)",
            ShardTotal.Fixed(2) to "Fixed(count=2)",
            ShardSelection.All to "All",
            ShardSelection.Range(1, 2) to "Range(first=1, last=2)",
            ShardSelection.Range(1, 3) to "Range(first=1, last=3)",
            ShardSelection.Range(2, 2) to "Range(first=2, last=2)",
            CommandRegistration.Global to "Global",
            CommandRegistration.Guild(GuildId(1)) to "Guild(guild=1)",
            CommandRegistration.Guild(GuildId(2)) to "Guild(guild=2)",
        )
        val twins = listOf(
            ShardTotal.Fixed(2) to ShardTotal.Fixed(2),
            ShardSelection.Range(1, 2) to ShardSelection.Range(1, 2),
            CommandRegistration.Guild(GuildId(1)) to CommandRegistration.Guild(GuildId(1)),
        )

        assertEquals(10, printed.map { (value, _) -> value }.toSet().size)
        printed.forEach { (value, text) -> assertEquals(text, value.toString()) }
        twins.forEach { (one, other) ->
            assertEquals(one, other)
            assertEquals(one.hashCode(), other.hashCode(), "$one")
        }
    }

    //region Helpers
    private fun built(change: BotConfig.Builder.() -> Unit = {}): BotConfig =
        BotConfig.Builder(Secret("a.token")).apply(change).build().getOrThrow()

    private fun messagesOf(total: ShardTotal, selection: ShardSelection): List<String> =
        BotConfig.Builder(Secret("t")).apply {
            shardTotal = total
            shardSelection = selection
        }.build().messages()
    //endregion
}
