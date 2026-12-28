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
        // The space after "words" is a template, so that an editor that trims line ends does not drop it.
        //language=properties
        val text = '\uFEFF' + """
            # a comment
            bot.a=1
            bot.b : two words${' '}
            ! another
            bot.c=x\u0041
            bot.d=C:\\data
            bot.a=2
            bot.e
        """.trimIndent() + "\n"

        assertEquals(
            mapOf("bot.a" to "2", "bot.b" to "two words ", "bot.c" to "xA", "bot.d" to "C:\\data", "bot.e" to ""),
            ConfigProperties.parse(text.reader()).getOrThrow(),
        )
        assertEquals(emptyMap(), ConfigProperties.parse("".reader()).getOrThrow())
    }

    @Test
    fun `a broken escape and a reader that fails are problems with no key and no text of the file`() {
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
            ConfigProperties.parse(failingReader(IOException("x"))).problems(),
        )
    }

    @Test
    fun `an illegal argument of the reader itself is no broken escape`() {
        assertEquals(
            listOf(ConfigProblem(null, "The properties text cannot be read as UTF-8 text")),
            ConfigProperties.parse(failingReader(IllegalArgumentException("x"))).problems(),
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

    private fun failingReader(failure: Exception): Reader = object : Reader() {
        override fun read(target: CharArray, offset: Int, length: Int): Int = throw failure

        override fun close() = Unit
    }
}
