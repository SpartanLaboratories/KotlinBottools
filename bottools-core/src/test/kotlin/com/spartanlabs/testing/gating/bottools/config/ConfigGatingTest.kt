package com.spartanlabs.testing.gating.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.BotConfig
import com.spartanlabs.bottools.config.CommandRegistration
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigProperties
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.config.PrivilegedIntents
import com.spartanlabs.bottools.config.Secret
import com.spartanlabs.bottools.config.ShardSelection
import com.spartanlabs.bottools.config.ShardTotal
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.logging.CoreEvents
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.config.PREFIX
import com.spartanlabs.testing.support.bottools.config.messages
import com.spartanlabs.testing.support.bottools.config.problems
import com.spartanlabs.testing.support.bottools.logging.captureEvents
import com.spartanlabs.testing.support.bottools.logging.fields
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.io.TempDir
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

// A text that nothing may show.
private const val SECRET = "sentinel-Zx9"

/**
 * Gating tests - the promises of a configuration: one read returns every problem, each value comes from its place, a
 * load and a builder hold the same rules, nothing a read returns or logs holds a secret, and a schema or a name outside
 * its form is refused.
 */
@OptIn(ExperimentalBotToolsApi::class)
class ConfigGatingTest {

    @Test
    fun `a load returns every problem of the configuration in one failure`() {
        val loaded = BotConfig.load(
            PREFIX,
            environment = mapOf(
                "BOT_TOKEN" to "two words",
                "BOT_SHARDING_TOTAL" to "4",
                "BOT_SHARDING_RANGE" to "2-9",
                "BOT_INTENTS_PRIVILEGED" to "GUILD_MEMBERS, GUILD_BANS",
                "BOT_COMMANDS_REGISTRATION" to "everywhere",
            ),
            properties = mapOf("bot.shutdown.grace" to "soon", "bot.jobs.enabled" to "perhaps"),
        )

        assertEquals(
            listOf(
                "BOT_TOKEN is not valid: expected text with no whitespace",
                "BOT_INTENTS_PRIVILEGED is not valid: expected a list of any of GUILD_MEMBERS, GUILD_PRESENCES, " +
                    "MESSAGE_CONTENT",
                "BOT_COMMANDS_REGISTRATION is not valid: expected global, or a guild id",
                "bot.shutdown.grace in the properties file is not valid: expected a duration from 1ms to 1d",
                "bot.jobs.enabled in the properties file is not valid: expected true or false",
                "BOT_SHARDING_RANGE is not valid: expected shard ids from 0 to 3, the lower one first",
            ),
            loaded.messages(),
        )
    }

    @Test
    fun `the problems of an application's keys and of the library's come back together`() {
        val port = ConfigKey.required("status.port", TextCodecs.int(1..65_535))
        val schema = BotConfig.keys + ConfigSchema.of(port)

        val read = schema.read(ConfigInputs(PREFIX, mapOf("BOT_JOBS_ENABLED" to "perhaps"), emptyMap()))

        assertEquals(listOf("token", "jobs.enabled", "status.port"), read.problems().map { it.key })
    }

    @Test
    fun `each value comes from the environment, then the properties file, then its default`() {
        val loaded = BotConfig.load(
            PREFIX,
            environment = mapOf(
                "BOT_TOKEN" to "a.token",
                "BOT_SHARDING_TOTAL" to "4",
                "BOT_SHARDING_RANGE" to "0-1",
                "BOT_SHUTDOWN_GRACE" to "20s",
            ),
            properties = mapOf(
                "bot.shutdown.grace" to "30s",
                "bot.intents.privileged" to "message_content",
                "bot.commands.registration" to "42",
            ),
        )

        val expected = BotConfig.Builder(Secret("a.token")).apply {
            shardTotal = ShardTotal.Fixed(4)
            shardSelection = ShardSelection.Range(0, 1)
            shutdownGrace = 20.seconds
            allowedPrivilegedIntents = setOf(PrivilegedIntents.MESSAGE_CONTENT)
            commandRegistration = CommandRegistration.Guild(GuildId(42))
        }
        assertEquals(expected.build().getOrThrow(), loaded.getOrThrow())
    }

    @Test
    fun `a secret comes from its file or its variable, never from the properties file`() {
        assertEquals("in.a.file", token(mapOf("BOT_TOKEN_FILE" to "token.txt")).getOrThrow())
        assertEquals("in.a.variable", token(mapOf("BOT_TOKEN" to "in.a.variable")).getOrThrow())
        assertEquals(listOf("token"), token(emptyMap()).problems().map { it.key })
        assertEquals(
            listOf("BOT_TOKEN and BOT_TOKEN_FILE are both set: set only one of them"),
            token(mapOf("BOT_TOKEN" to "in.a.variable", "BOT_TOKEN_FILE" to "token.txt")).messages(),
        )
    }

    @Test
    fun `a builder is held to the rules a load is held to`() {
        val built = BotConfig.Builder(Secret("two words")).apply {
            shardTotal = ShardTotal.Fixed(4)
            shardSelection = ShardSelection.Range(2, 9)
            allowedPrivilegedIntents = setOf("GUILD_BANS")
            shutdownGrace = 0.seconds
        }.build()

        assertEquals(
            listOf("token", "intents.privileged", "shutdown.grace", "sharding.range"),
            built.problems().map { it.key },
        )
    }

    @Test
    fun `nothing a read returns or logs holds a secret`() {
        val environment = mapOf("BOT_TOKEN" to "$SECRET is refused", "BOT_TOKN" to SECRET)
        val properties = mapOf("bot.token" to SECRET)
        lateinit var shown: List<String>

        val records = captureEvents {
            val refused = BotConfig.load(PREFIX, environment, properties)
            val loaded = BotConfig.load(PREFIX, mapOf("BOT_TOKEN" to SECRET), emptyMap())
            shown = refused.messages() + refused.toString() + loaded.getOrThrow().toString()
        }

        assertTrue(records.isNotEmpty())
        val logged = records.flatMap { record -> record.fields.map { it.toString() } + record.formattedMessage }
        (shown + logged).forEach { assertFalse(SECRET in it, it) }
    }

    @Test
    fun `a name under the prefix that no key accounts for is warned of and is no problem`() {
        val environment = mapOf("BOT_TOKEN" to "a.token", "BOT_JOBS_ENABLE" to "false")

        val records = captureEvents { assertTrue(BotConfig.load(PREFIX, environment, emptyMap()).isSuccess) }

        assertEquals(
            listOf(
                listOf(
                    "event.name" to CoreEvents.CONFIG_UNKNOWN_KEY.value,
                    "config.unknown_name" to "BOT_JOBS_ENABLE",
                    "config.nearest_name" to "BOT_JOBS_ENABLED",
                ),
            ),
            records.map { it.fields }.filter { ("event.name" to CoreEvents.CONFIG_UNKNOWN_KEY.value) in it },
        )
    }

    @Test
    fun `a reserved namespace is not warned of`() {
        val schema = BotConfig.keys.reserving("tracker")
        val environment = mapOf("BOT_TOKEN" to "a.token", "BOT_TRACKER_URL" to "x", "BOT_TRACKERS" to "x")

        val records = captureEvents {
            assertTrue(schema.read(ConfigInputs(PREFIX, environment, mapOf("bot.tracker.port" to "1"))).isSuccess)
        }

        assertEquals(listOf<Any>("BOT_TRACKERS"), records.mapNotNull { it.fields.toMap()["config.unknown_name"] })
    }

    @Test
    fun `a schema with two keys of one variable, and a name outside its grammar, are refused`() {
        val dotted = key("a.b")
        val hyphened = key("a-b")
        val clash = "The keys a.b and a-b are both set by the variable A_B"
        val name = "The key name A.b is not valid: expected dot-separated segments of lowercase letters and digits, " +
            "each starting with a letter, with single hyphens allowed inside a segment"
        val prefix = "The prefix bot is not valid: expected words of capital letters and digits joined by single " +
            "underscores, each starting with a letter"

        assertEquals(clash, refusal { ConfigSchema.of(dotted, hyphened) })
        assertEquals(clash, refusal { ConfigSchema.of(dotted) + ConfigSchema.of(hyphened) })
        assertEquals(name, refusal { key("A.b") })
        assertEquals(name, refusal { ConfigSchema.of().reserving("A.b") })
        assertEquals(prefix, refusal { ConfigInputs("bot", emptyMap()) })
    }

    @Test
    fun `a properties text is read by name, and a broken escape in it is a problem`() {
        assertEquals(
            mapOf("bot.jobs.enabled" to "false", "bot.shutdown.grace" to "20s"),
            ConfigProperties.parse("bot.jobs.enabled=false\nbot.shutdown.grace = 20s\n".reader()).getOrThrow(),
        )
        assertEquals(
            listOf("The properties text holds a \\u escape that is not followed by four hexadecimal digits"),
            ConfigProperties.parse("bot.jobs.enabled=\\u00zz".reader()).messages(),
        )
    }

    @Test
    fun `a properties file is read by name, and a missing one is a problem`(@TempDir folder: Path) {
        val file = Files.writeString(folder.resolve("bot.properties"), "bot.jobs.enabled=false\n")
        val none = folder.resolve("none.properties")

        assertEquals(mapOf("bot.jobs.enabled" to "false"), ConfigProperties.read(file).getOrThrow())
        assertEquals(listOf("The properties file $none does not exist"), ConfigProperties.read(none).messages())
    }

    @Test
    fun `a secret's file is read from the disk unless another reader is given`(@TempDir folder: Path) {
        val file = Files.writeString(folder.resolve("token.txt"), "a.token\n")

        val loaded = BotConfig.load(PREFIX, mapOf("BOT_TOKEN_FILE" to file.toString()), emptyMap())

        assertEquals("a.token", loaded.getOrThrow().token.expose())
    }

    //region Helpers
    private fun key(name: String): ConfigKey<String> = ConfigKey.required(name, TextParser { Result.success(it) })

    // What a declaration outside its form is refused with.
    private fun refusal(declare: () -> Unit): String? = assertFailsWith<IllegalArgumentException> { declare() }.message

    // The text of the token that a read takes, beside a token in the properties file.
    private fun token(environment: Map<String, String>): Result<String> {
        val inputs = ConfigInputs(PREFIX, environment, mapOf("bot.token" to "in.properties")) {
            Result.success("in.a.file\n")
        }
        return BotConfig.keys.read(inputs).map { BotConfig.from(it).token.expose() }
    }
    //endregion
}
