package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.ConfigProblem
import com.spartanlabs.bottools.config.ConfigProperties
import com.spartanlabs.testing.support.bottools.config.problems
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
import java.io.Reader
import java.io.StringReader
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/** Component tests - [ConfigProperties.parse]: Java's properties format, its failures and the reader it is given. */
@OptIn(ExperimentalBotToolsApi::class)
class ConfigPropertiesTest {

    @Test
    fun `a text is read as Java's properties format`() {
        val text = "\uFEFF# a comment\nbot.a=1\nbot.b : two words \n! another\nbot.c=x\\u0041\nbot.d=C:\\\\data\n" +
            "bot.a=2\nbot.e\n"

        assertEquals(
            mapOf("bot.a" to "2", "bot.b" to "two words ", "bot.c" to "xA", "bot.d" to "C:\\data", "bot.e" to ""),
            ConfigProperties.parse(text.reader()).getOrThrow(),
        )
        assertEquals(emptyMap(), ConfigProperties.parse("".reader()).getOrThrow())
    }

    @Test
    fun `a broken escape and a reader that fails are problems with no key and no text of the file`() {
        val failing = object : Reader() {
            override fun read(target: CharArray, offset: Int, length: Int): Int = throw IOException("x")

            override fun close() = Unit
        }

        assertEquals(
            listOf(
                ConfigProblem(
                    null,
                    "The properties text holds a \\u escape that is not followed by four hexadecimal digits",
                ),
            ),
            ConfigProperties.parse("a=\\u00zz".reader()).problems(),
        )
        assertEquals(
            listOf(ConfigProblem(null, "The properties text cannot be read as UTF-8 text")),
            ConfigProperties.parse(failing).problems(),
        )
    }

    @Test
    fun `the reader is left open`() {
        var closed = false
        val reader = object : StringReader("a=1") {
            override fun close() {
                closed = true
                super.close()
            }
        }

        assertTrue(ConfigProperties.parse(reader).isSuccess)

        assertFalse(closed)
    }
}
