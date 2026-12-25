package com.spartanlabs.testing.deterministic.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.config.ConfigNames
import com.spartanlabs.bottools.config.NearestName
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Locale
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull
//endregion

/** Deterministic tests - the names a key has, whatever the locale, and the nearest of the declared names. */
class ConfigNamesDeterministicTest {

    @Test
    fun `a name maps to one variable, one file variable and one property`() {
        val names = ConfigNames("MY_BOT")
        val expected = listOf(
            Triple("token", "MY_BOT_TOKEN", "my_bot.token"),
            Triple("shutdown.cancel-timeout", "MY_BOT_SHUTDOWN_CANCEL_TIMEOUT", "my_bot.shutdown.cancel-timeout"),
            Triple("i.i2-i", "MY_BOT_I_I2_I", "my_bot.i.i2-i"),
        )

        expected.forEach { (name, variable, property) ->
            assertEquals(variable, names.variable(name))
            assertEquals("${variable}_FILE", names.fileVariable(name))
            assertEquals(property, names.property(name))
        }
    }

    @Test
    fun `the mapping does not depend on the default locale`() {
        val before = Locale.getDefault()
        try {
            // Turkish maps i to a capital that is not I, and I to a small letter that is not i.
            Locale.setDefault(Locale.forLanguageTag("tr-TR"))
            val names = ConfigNames("BIT")

            assertEquals("BIT_ID", names.variable("id"))
            assertEquals("bit.id", names.property("id"))
        } finally {
            Locale.setDefault(before)
        }
    }

    @Test
    fun `the nearest name is the closest within two edits, the first of equals`() {
        val declared = listOf("BOT_TOKEN", "BOT_TOKENS", "BOT_JOBS_ENABLED")
        val nearest = mapOf(
            "BOT_TOKEN" to "BOT_TOKEN",
            "bot_token" to "BOT_TOKEN",
            "BOT_TOKN" to "BOT_TOKEN",
            "BOT_TOKNE" to "BOT_TOKEN",
            "BOT_TOKENSS" to "BOT_TOKENS",
            "BOT_JOBS_ENABL" to "BOT_JOBS_ENABLED",
        )

        nearest.forEach { (name, expected) -> assertEquals(expected, NearestName.of(name, declared), name) }
        listOf("BOT_TOK_X_Y", "BOT_JOBS_ENAB", "", "X".repeat(100_000)).forEach { name ->
            assertNull(NearestName.of(name, declared), "a name of ${name.length} characters")
        }
        assertEquals("AB", NearestName.of("AC", listOf("AB", "AD")))
        assertNull(NearestName.of("A", emptyList()))
    }
}
