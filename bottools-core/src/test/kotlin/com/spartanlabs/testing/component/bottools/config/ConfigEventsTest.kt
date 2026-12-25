package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.logging.captureEvents
import com.spartanlabs.testing.support.bottools.logging.fields
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
import ch.qos.logback.classic.spi.ILoggingEvent
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the events of a read: what `config.loaded` carries, and which names `config.unknown_key` warns of.
 */
@OptIn(ExperimentalBotToolsApi::class)
class ConfigEventsTest {

    private val asIs = TextParser { Result.success(it) }
    private val twoKeys = ConfigSchema.of(ConfigKey.secret("token"), ConfigKey.defaulted("jobs.enabled", asIs, "x"))

    @Test
    fun `a read logs the keys by the place their values came from`() {
        val schema = ConfigSchema.of(
            ConfigKey.secret("a"),
            ConfigKey.secret("b"),
            ConfigKey.required("c", asIs),
            ConfigKey.required("d", asIs),
            ConfigKey.defaulted("e", asIs, "x"),
            ConfigKey.required("f", asIs),
        )
        val environment = mapOf("BOT_A" to "1", "BOT_B_FILE" to "p", "BOT_C" to "1", "BOT_F" to "1")

        val record = records(schema, environment, mapOf("bot.d" to "1")).single()

        assertEquals(Level.INFO, record.level)
        assertEquals("The configuration was read", record.formattedMessage)
        assertEquals("com.spartanlabs.bottools.config.ConfigSchema", record.loggerName)
        assertEquals(
            listOf(
                "event.name" to "config.loaded",
                "config.prefix" to "BOT",
                "config.from_environment" to "a, c, f",
                "config.from_secret_file" to "b",
                "config.from_file" to "d",
                "config.from_default" to "e",
                "config.problems" to 0L,
            ),
            record.fields,
        )
    }

    @Test
    fun `a read with problems is logged too, without the keys that have no value`() {
        val a = ConfigKey.required("a", asIs)
        val schema = ConfigSchema.of(a, ConfigKey.required("b", asIs), ConfigKey.secret("c"))
            .checking(a) { problem(a, "x") }

        assertEquals(
            listOf(
                "event.name" to "config.loaded",
                "config.prefix" to "BOT",
                "config.from_environment" to "a",
                "config.problems" to 3L,
            ),
            records(schema, mapOf("BOT_A" to "1")).single().fields,
        )
    }

    @Test
    fun `a long list of keys is not cut at the length of other texts`() {
        val names = (1..60).map { "a-rather-long-name.of-a-key-$it" }
        val keys = names.map { ConfigKey.defaulted(it, asIs, "x") }

        val record = records(ConfigSchema.of(*keys.toTypedArray())).single()

        assertEquals(names.joinToString(), record.fields.toMap()["config.from_default"])
    }

    @Test
    fun `each list of keys is cut at 4096 characters, its mark included`() {
        val names = (1..200).map { "a-rather-long-name.of-a-key-$it" }
        val plain = ConfigSchema.of(*names.map { ConfigKey.defaulted(it, asIs, "x") }.toTypedArray())
        val secrets = ConfigSchema.of(*names.map { ConfigKey.secret(it) }.toTypedArray())
        val variables = names.map { "BOT_" + it.replace('.', '_').replace('-', '_').uppercase() }
        val reads = mapOf(
            "config.from_environment" to records(plain, variables.associateWith { "x" }),
            "config.from_secret_file" to records(secrets, variables.associate { "${it}_FILE" to "p" }),
            "config.from_file" to records(plain, properties = names.associate { "bot.$it" to "x" }),
            "config.from_default" to records(plain),
        )

        reads.forEach { (field, records) ->
            val list = records.single().fields.toMap()[field].toString()
            // The text keeps 4094 characters, and the mark, a backslash and an ellipsis, makes up the 4096.
            assertEquals(4096, list.length, field)
            assertEquals(names.joinToString().take(4094) + "\\\u2026", list, field)
        }
    }

    @Test
    fun `an unknown variable is warned of with the nearest declared one`() {
        val message = "An environment variable is no declared key"
        val environment = eachSet(
            "BOT_TOKN", "bot_token", "BOT_TOKEN_FILES", "BOT_COLOUR", "Bot_Jobs_Enabled", "OTHER_TOKEN", "BOT",
            "BOTTOKEN",
        )

        assertEquals(
            listOf(
                Triple(message, "BOT_COLOUR", null),
                Triple(message, "BOT_TOKEN_FILES", "BOT_TOKEN_FILE"),
                Triple(message, "BOT_TOKN", "BOT_TOKEN"),
                Triple(message, "Bot_Jobs_Enabled", "BOT_JOBS_ENABLED"),
                Triple(message, "bot_token", "BOT_TOKEN"),
            ),
            unknown(twoKeys, environment),
        )
        assertTrue(records(twoKeys, environment).dropLast(1).all { it.level == Level.WARN })
    }

    @Test
    fun `an unknown name in the properties file is warned of, and a secret's name in its own words`() {
        val message = "A name in the properties file is no declared key"
        val properties = eachSet(
            "bot.token", "bot.token.file", "bot.jobs.enable", "bot.jobs.Enabled", "BOT.x", "other.x", "bot",
        )

        assertEquals(
            listOf(
                Triple(message, "bot.jobs.Enabled", "bot.jobs.enabled"),
                Triple(message, "bot.jobs.enable", "bot.jobs.enabled"),
                Triple("A secret in the properties file is not read", "bot.token", "BOT_TOKEN"),
                Triple(message, "bot.token.file", null),
            ),
            unknown(twoKeys, properties = properties),
        )
    }

    @Test
    fun `a reserved namespace is not warned of, and a declared key in it is still read`() {
        val key = ConfigKey.required("feed.hosts", asIs)
        val schema = (ConfigSchema.of(key) + ConfigSchema.of().reserving("feed")).reserving("web-ui")
        val environment = eachSet(
            "BOT_FEED", "BOT_FEED_X", "bot_feed_y", "BOT_FEEDS", "BOT_FEED_HOSTS", "BOT_WEB_UI", "BOT_WEB_UI_PORT",
            "BOT_WEB",
        )
        val properties = eachSet("bot.feed", "bot.feed.x", "bot.feeds", "bot.web-ui.x", "bot.web")

        assertEquals(listOf("BOT_FEEDS", "BOT_WEB"), unknown(schema, environment).map { it.second })
        assertEquals(
            listOf("bot.feeds", "bot.web"),
            unknown(schema, eachSet("BOT_FEED_HOSTS"), properties).map { it.second },
        )
        assertEquals("x", schema.read(ConfigInputs("BOT", environment, emptyMap())).getOrThrow()[key])
    }

    @Test
    fun `the warnings come before the read's own event, variables first`() {
        val schema = ConfigSchema.of(ConfigKey.required("a", asIs))
        val environment = mapOf("BOT_X" to "x")
        val properties = mapOf("bot.y" to "y")

        assertEquals(
            listOf("config.unknown_key", "config.unknown_key", "config.loaded"),
            records(schema, environment, properties).map { it.fields.toMap()["event.name"] },
        )
        assertEquals(listOf("BOT_X", "bot.y"), unknown(schema, environment, properties).map { it.second })
    }

    //region Helpers
    private fun records(
        schema: ConfigSchema,
        environment: Map<String, String> = emptyMap(),
        properties: Map<String, String> = emptyMap(),
    ): List<ILoggingEvent> = captureEvents {
        schema.read(ConfigInputs("BOT", environment, properties) { Result.success("s") })
    }

    // Each record before the read's own as its message, the name that was found and the nearest declared one.
    private fun unknown(
        schema: ConfigSchema,
        environment: Map<String, String> = emptyMap(),
        properties: Map<String, String> = emptyMap(),
    ): List<Triple<String, Any?, Any?>> = records(schema, environment, properties).dropLast(1).map { record ->
        val fields = record.fields.toMap()
        Triple(record.formattedMessage, fields["config.unknown_name"], fields["config.nearest_name"])
    }

    private fun eachSet(vararg names: String): Map<String, String> = names.associateWith { "x" }
    //endregion
}
