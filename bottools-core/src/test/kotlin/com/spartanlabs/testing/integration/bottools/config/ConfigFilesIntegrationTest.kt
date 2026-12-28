package com.spartanlabs.testing.integration.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.BotConfig
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigProperties
import com.spartanlabs.bottools.config.ShardTotal
import com.spartanlabs.testing.support.bottools.config.messages
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.io.TempDir
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
//endregion

/** Integration tests - a configuration with real files and the process's own environment. */
@OptIn(ExperimentalBotToolsApi::class)
class ConfigFilesIntegrationTest {

    @TempDir
    lateinit var folder: Path

    @Test
    fun `a token is read from the file its variable names`() {
        val file = folder.resolve("token.txt")
        val texts = listOf(
            "a.token" to "a.token",
            "a.token\n" to "a.token",
            "a.token\r\n" to "a.token",
            "\uFEFFa.token\n" to "a.token",
            "\u00E9\uD83D\uDE00" to "\u00E9\uD83D\uDE00",
        )

        texts.forEach { (text, token) ->
            Files.writeString(file, text)
            assertEquals(token, load(file).getOrThrow().token.expose())
        }
    }

    @Test
    fun `a file that cannot be read is a problem that names the variable and not the path`() {
        val latin = Files.write(folder.resolve("latin.txt"), byteArrayOf(0x61, 0xE9.toByte()))
        val blank = Files.writeString(folder.resolve("blank.txt"), "\n")
        val unreadable = "the path of a UTF-8 text file that this process can read"
        val files = listOf(
            folder.resolve("none.txt").toString() to "the path of a file that exists",
            folder.toString() to unreadable,
            latin.toString() to unreadable,
            "a\u0000b" to unreadable,
            blank.toString() to "the path of a file that is not blank",
        )

        files.forEach { (path, expected) ->
            val loaded = BotConfig.load("BOT", mapOf("BOT_TOKEN_FILE" to path), emptyMap())
            assertEquals(listOf("BOT_TOKEN_FILE is not valid: expected $expected"), loaded.messages(), path)
        }
    }

    @Test
    fun `a properties file feeds a load`() {
        val file = Files.writeString(
            folder.resolve("bot.properties"),
            '\uFEFF' + listOf("bot.sharding.total=4", "bot.shutdown.grace = 20s", "# \u00E9")
                .joinToString("\r\n", postfix = "\r\n"),
        )

        val properties = ConfigProperties.read(file).getOrThrow()
        val config = BotConfig.load("BOT", mapOf("BOT_TOKEN" to "t"), properties).getOrThrow()

        assertEquals(mapOf("bot.sharding.total" to "4", "bot.shutdown.grace" to "20s"), properties)
        assertEquals(ShardTotal.Fixed(4), config.shardTotal)
    }

    @Test
    fun `a properties file that cannot be read is a problem that names it`() {
        val none = folder.resolve("none.properties")
        val latin = Files.write(folder.resolve("latin.properties"), byteArrayOf(0x61, 0x3D, 0xE9.toByte()))

        assertEquals(listOf("The properties file $none does not exist"), ConfigProperties.read(none).messages())
        listOf(folder, latin).forEach { path ->
            assertEquals(
                listOf("The properties file $path cannot be read as UTF-8 text"),
                ConfigProperties.read(path).messages(),
            )
        }
    }

    @Test
    fun `a properties file with a broken escape is a problem that names it and holds none of its text`() {
        val file = Files.writeString(
            folder.resolve("broken.properties"),
            //language=properties
            """
            bot.a=sentinel-Zx9
            bot.b=\u00zz
            """.trimIndent() + "\n",
        )

        val read = ConfigProperties.read(file)

        assertEquals(
            listOf("The properties file $file holds a \\u escape that is not followed by four hexadecimal digits"),
            read.messages(),
        )
        val shown = assertNotNull(read.exceptionOrNull()).stackTraceToString()
        listOf("sentinel-Zx9", "00zz", "bot.a", "bot.b").forEach { text -> assertFalse(text in shown, text) }
    }

    // The build's test task sets BOTTOOLS_TEST_TOKEN to process.token, which this test and the next one read.
    @Test
    fun `a load of a prefix alone reads the environment of the process`() {
        assertEquals("process.token", BotConfig.load("BOTTOOLS_TEST").getOrThrow().token.expose())
    }

    @Test
    fun `inputs of a prefix alone hold the environment of the process`() {
        val values = BotConfig.keys.read(ConfigInputs("BOTTOOLS_TEST")).getOrThrow()

        assertEquals("process.token", BotConfig.from(values).token.expose())
    }

    //region Helpers
    private fun load(path: Path): Result<BotConfig> =
        BotConfig.load("BOT", mapOf("BOT_TOKEN_FILE" to path.toString()), emptyMap())
    //endregion
}
