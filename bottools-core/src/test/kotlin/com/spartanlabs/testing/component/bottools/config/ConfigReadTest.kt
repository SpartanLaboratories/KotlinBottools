package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.config.Secret
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.config.messages
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertSame
//endregion

/**
 * Component tests - [ConfigSchema.read] of one key: where its value comes from, how the text is taken, and what a
 * problem says.
 */
@OptIn(ExperimentalBotToolsApi::class)
class ConfigReadTest {

    private val asIs = TextParser { Result.success(it) }
    private val plain = ConfigKey.required("a.key", asIs)
    private val secret = ConfigKey.secret("a.secret")

    @Test
    fun `the environment wins over the properties file, and both over the default`() {
        val key = ConfigKey.defaulted("a.key", asIs, "default")
        val properties = mapOf("bot.a.key" to "file")

        assertEquals("environment", read(key, mapOf("BOT_A_KEY" to "environment"), properties).getOrThrow())
        assertEquals("file", read(key, properties = properties).getOrThrow())
        assertEquals("default", read(key).getOrThrow())
    }

    @Test
    fun `a blank value is not set`() {
        listOf("", " ", "\t\n").forEach { blank ->
            val variable = mapOf("BOT_A_KEY" to blank)
            assertEquals("file", read(plain, variable, mapOf("bot.a.key" to "file")).getOrThrow())
            assertEquals(
                listOf("BOT_A_KEY is not set, and neither is bot.a.key in the properties file"),
                read(plain, variable, mapOf("bot.a.key" to blank)).messages(),
            )

            val inVariable = mapOf("BOT_A_SECRET" to "s", "BOT_A_SECRET_FILE" to blank)
            assertEquals(Secret("s"), read(secret, inVariable).getOrThrow())
            val inFile = mapOf("BOT_A_SECRET" to blank, "BOT_A_SECRET_FILE" to "p")
            assertEquals(Secret("s"), read(secret, inFile) { Result.success("s") }.getOrThrow())
        }
    }

    @Test
    fun `values are trimmed`() {
        assertEquals("a b", read(plain, mapOf("BOT_A_KEY" to " a b\t")).getOrThrow())
        assertEquals("a b", read(plain, properties = mapOf("bot.a.key" to " a b ")).getOrThrow())
        assertEquals(Secret("a b"), read(secret, mapOf("BOT_A_SECRET" to " a b\n")).getOrThrow())
    }

    @Test
    fun `a secret from a file loses its trailing line ends only`() {
        val twoLines = "s\nt"
        val expected = mapOf(
            "s" to "s",
            "s\n" to "s",
            "s\r\n" to "s",
            "s\n\r\n" to "s",
            " s \n" to " s ",
            "\ns" to "\ns",
            "$twoLines\n" to twoLines,
        )

        expected.forEach { (text, kept) ->
            val taken = read(secret, mapOf("BOT_A_SECRET_FILE" to "p")) { Result.success(text) }.getOrThrow()
            assertEquals(kept, taken.expose())
        }
    }

    @Test
    fun `the file a secret's variable names is read once, by its trimmed path`() {
        val paths = mutableListOf<String>()

        val read = read(secret, mapOf("BOT_A_SECRET_FILE" to " /run/secrets/a \n")) { path ->
            paths += path
            Result.success("s")
        }

        assertEquals(Secret("s"), read.getOrThrow())
        assertEquals(listOf("/run/secrets/a"), paths)
    }

    @Test
    fun `a missing value is a problem that names every place it could be in`() {
        assertEquals(listOf("BOT_A_KEY is not set"), read(plain).messages())
        assertEquals(
            listOf("BOT_A_KEY is not set, and neither is bot.a.key in the properties file"),
            read(plain, properties = mapOf("other" to "x")).messages(),
        )
        assertEquals(
            listOf(
                "BOT_A_SECRET is not set, and neither is BOT_A_SECRET_FILE, the path of a file that holds it: a " +
                    "secret is read from the environment only",
            ),
            read(secret, properties = mapOf("bot.a.secret" to "s")).messages(),
        )
    }

    @Test
    fun `a secret set in both forms is a problem that names both`() {
        assertEquals(
            listOf("BOT_A_SECRET and BOT_A_SECRET_FILE are both set: set only one of them"),
            read(secret, mapOf("BOT_A_SECRET" to "s", "BOT_A_SECRET_FILE" to "p")).messages(),
        )
    }

    @Test
    fun `a secret file that cannot be used is a problem`() {
        val files = listOf<Pair<String, (String) -> Result<String>>>(
            "the path of a file that is not blank" to { Result.success("") },
            "the path of a file that is not blank" to { Result.success(" ") },
            "the path of a file that is not blank" to { Result.success("\r\n") },
            "a phrase" to { Result.failure(ValueFormatException("a phrase")) },
            "the path of a file that can be read" to { Result.failure(IOException("p")) },
            "the path of a file that can be read" to { throw IOException("p") },
        )

        files.forEach { (expected, file) ->
            assertEquals(
                listOf("BOT_A_SECRET_FILE is not valid: expected $expected"),
                read(secret, mapOf("BOT_A_SECRET_FILE" to "p"), files = file).messages(),
            )
        }
    }

    @Test
    fun `a value that does not parse is a problem in the words of the parser's phrase`() {
        val aNumber = TextParser<Int> { Result.failure(ValueFormatException("a number")) }
        val parsers = listOf(
            "a number" to aNumber,
            "a value the application can read" to TextParser<Int> { Result.failure(NumberFormatException(it)) },
            "a value the application can read" to TextParser<Int> { throw NumberFormatException(it) },
        )

        parsers.forEach { (expected, parser) ->
            assertEquals(
                listOf("BOT_A_KEY is not valid: expected $expected"),
                read(ConfigKey.required("a.key", parser), mapOf("BOT_A_KEY" to "x")).messages(),
            )
        }
        assertEquals(
            listOf("bot.a.key in the properties file is not valid: expected a number"),
            read(ConfigKey.required("a.key", aNumber), properties = mapOf("bot.a.key" to "x")).messages(),
        )
    }

    @Test
    fun `a secret file whose text the parser refuses is a problem in the words of the parser's phrase`() {
        val parsers = listOf(
            "a number" to TextParser<Int> { Result.failure(ValueFormatException("a number")) },
            "a value the application can read" to TextParser<Int> { throw NumberFormatException(it) },
        )

        parsers.forEach { (expected, parser) ->
            assertEquals(
                listOf("BOT_A_SECRET_FILE is not valid: expected $expected"),
                read(ConfigKey.secret("a.secret", parser), mapOf("BOT_A_SECRET_FILE" to "p")) { Result.success("s") }
                    .messages(),
            )
        }
    }

    @Test
    fun `a secret key takes a parser and a default like any other key`() {
        val none = Any()
        val parser = TextParser<Any> { Result.success("read $it") }
        val key = ConfigKey.secret("a.secret", parser, none)
        val environment = mapOf("BOT_A_SECRET" to "s")

        assertSame(none, read(key).getOrThrow())
        assertEquals("read s", read(key, environment).getOrThrow())
        assertEquals("read s", read(ConfigKey.secret("a.secret", parser), environment).getOrThrow())
        assertEquals(
            listOf("BOT_A_SECRET_FILE is not valid: expected the path of a file that is not blank"),
            read(key, mapOf("BOT_A_SECRET_FILE" to "p")) { Result.success("") }.messages(),
        )
    }

    @Test
    fun `a file variable of a key that is no secret is not read`() {
        assertEquals(listOf("BOT_A_KEY is not set"), read(plain, mapOf("BOT_A_KEY_FILE" to "p")).messages())
    }

    //region Helpers
    private fun <T : Any> read(
        key: ConfigKey<T>,
        environment: Map<String, String> = emptyMap(),
        properties: Map<String, String> = emptyMap(),
        files: (String) -> Result<String> = { error("no file is read") },
    ): Result<T> =
        ConfigSchema.of(key).read(ConfigInputs("BOT", environment, properties, files)).map { it[key] }
    //endregion
}
