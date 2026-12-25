package com.spartanlabs.testing.nonfunctional.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.BotConfig
import com.spartanlabs.bottools.config.ConfigFailure
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigProperties
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.config.ConfigValues
import com.spartanlabs.bottools.config.Secret
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.logging.captureEvents
import com.spartanlabs.testing.support.bottools.logging.fields
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertTrue
//endregion

// A text that nothing may show.
private const val SECRET = "sentinel-Zx9"

/** Non-functional tests - the privacy of a configuration. */
@OptIn(ExperimentalBotToolsApi::class)
class ConfigPrivacyNonFunctionalTest {

    // One read that is given the text, and whether it fails.
    private class Read(private val name: String, val fails: Boolean, val run: () -> Result<Any>) {
        override fun toString(): String = name
    }

    private val reads = listOf(
        Read("a token that is taken", fails = false) { load(mapOf("BOT_TOKEN" to SECRET)) },
        Read("a token that is refused", fails = true) { load(mapOf("BOT_TOKEN" to "$SECRET x")) },
        Read("a token in both forms", fails = true) {
            load(mapOf("BOT_TOKEN" to SECRET, "BOT_TOKEN_FILE" to SECRET))
        },
        Read("a token in the properties file", fails = true) { load(emptyMap(), mapOf("bot.token" to SECRET)) },
        Read("a token under a misspelled name", fails = true) {
            load(mapOf("BOT_TOKN" to SECRET), mapOf("bot.tokn" to SECRET))
        },
        Read("a token file that is taken", fails = false) {
            load(mapOf("BOT_TOKEN_FILE" to "p")) { Result.success(SECRET) }
        },
        Read("a token file whose text is refused", fails = true) {
            load(mapOf("BOT_TOKEN_FILE" to "p")) { Result.success("$SECRET x") }
        },
        Read("a token file that does not exist", fails = true) {
            BotConfig.load("BOT", mapOf("BOT_TOKEN_FILE" to SECRET), emptyMap())
        },
        Read("a reading function that throws the path", fails = true) {
            load(mapOf("BOT_TOKEN_FILE" to SECRET)) { path -> throw IOException(path) }
        },
        Read("a reading function that fails with the path", fails = true) {
            load(mapOf("BOT_TOKEN_FILE" to SECRET)) { path -> Result.failure(IOException(path)) }
        },
        Read("an application's parser that throws the text", fails = true) { own { text -> error(text) } },
        Read("an application's parser that fails with the text", fails = true) {
            own { text -> Result.failure(IllegalStateException(text)) }
        },
        Read("a plain value that is refused", fails = true) {
            load(mapOf("BOT_TOKEN" to "t", "BOT_JOBS_ENABLED" to SECRET), mapOf("bot.sharding.total" to SECRET))
        },
        Read("a properties text with a broken escape", fails = true) {
            ConfigProperties.parse("a=$SECRET\\u00zz".reader())
        },
    )

    @Test
    fun `no record of a read holds a value`() {
        reads.forEach { read ->
            val records = captureEvents { assertEquals(read.fails, read.run().isFailure, "$read") }

            val logged = records.flatMap { record ->
                record.fields.map { it.toString() } + record.formattedMessage + record.throwableProxy?.message.orEmpty()
            }
            logged.forEach { text -> assertFalse(SECRET in text, "$read: $text") }
        }
    }

    @Test
    fun `no failure of a read holds a value`() {
        reads.filter { it.fails }.forEach { read ->
            val failure = assertIs<ConfigFailure>(read.run().exceptionOrNull(), "$read")

            val shown = failure.problems.map { it.toString() } + failure.toString() + failure.stackTraceToString()
            shown.forEach { text -> assertFalse(SECRET in text, "$read: $text") }
        }
    }

    @Test
    fun `nothing that holds a secret prints it`() {
        val inputs = ConfigInputs("BOT", mapOf("BOT_TOKEN" to SECRET), mapOf("bot.a" to SECRET))
        val values = BotConfig.keys.read(inputs).getOrThrow()
        val key = ConfigKey.secret("a", TextParser { Result.success(Secret(it)) }, Secret(SECRET))
        val holders = listOf(
            Secret(SECRET),
            BotConfig.from(values),
            BotConfig.Builder(Secret(SECRET)),
            values,
            inputs,
            key,
            ConfigSchema.of(key),
        )

        holders.forEach { holder -> assertFalse(SECRET in holder.toString(), holder::class.java.name) }
        assertTrue(SECRET in BotConfig.from(values).token.expose())
    }

    //region Helpers
    private fun load(
        environment: Map<String, String>,
        properties: Map<String, String> = emptyMap(),
        files: (String) -> Result<String> = { error("no file is read") },
    ): Result<BotConfig> =
        BotConfig.keys.read(ConfigInputs("BOT", environment, properties, files)).map { BotConfig.from(it) }

    // A read of a secret key of an application's own, whose parser is given the text.
    private fun own(parser: TextParser<Any>): Result<ConfigValues> =
        ConfigSchema.of(ConfigKey.secret("a", parser))
            .read(ConfigInputs("BOT", mapOf("BOT_A" to SECRET), emptyMap()))
    //endregion
}
