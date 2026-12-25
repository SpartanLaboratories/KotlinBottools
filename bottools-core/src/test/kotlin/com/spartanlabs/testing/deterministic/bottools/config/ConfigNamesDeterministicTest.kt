package com.spartanlabs.testing.deterministic.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigNames
import com.spartanlabs.bottools.config.NearestName
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Locale
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNull
//endregion

/**
 * Deterministic tests - the names a key has, whatever the locale, which names are under a prefix, the grammar of a key's
 * name, and the nearest of the declared names.
 */
@OptIn(ExperimentalBotToolsApi::class)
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
    fun `a variable is under the prefix in any case`() {
        val names = ConfigNames("MY_BOT")
        val expected = mapOf(
            "MY_BOT_TOKEN" to true,
            "my_bot_token" to true,
            "My_Bot_Token" to true,
            "MY_BOT_" to true,
            "MY_BOT" to false,
            "MY_BOTS_TOKEN" to false,
            "MY_BOT.TOKEN" to false,
            "OTHER_MY_BOT_TOKEN" to false,
            "" to false,
        )

        expected.forEach { (text, under) -> assertEquals(under, names.isVariable(text), text) }
    }

    @Test
    fun `a property is under the prefix in lower case only`() {
        val names = ConfigNames("MY_BOT")
        val expected = mapOf(
            "my_bot.token" to true,
            "my_bot.Token" to true,
            "my_bot." to true,
            "MY_BOT.token" to false,
            "My_bot.token" to false,
            "my_bot" to false,
            "my_bots.token" to false,
            "my_bot_token" to false,
            "other.my_bot.token" to false,
            "" to false,
        )

        expected.forEach { (text, under) -> assertEquals(under, names.isProperty(text), text) }
    }

    @Test
    fun `a key is set by one variable, and a secret by two`() {
        val names = ConfigNames("MY_BOT")
        val expected = mapOf(
            ConfigKey.required("status.port", TextParser { Result.success(it) }) to listOf("STATUS_PORT"),
            ConfigKey.defaulted("a.b-c", TextParser { Result.success(it) }, "x") to listOf("A_B_C"),
            ConfigKey.secret("token") to listOf("TOKEN", "TOKEN_FILE"),
            ConfigKey.secret("tracker.api-key") to listOf("TRACKER_API_KEY", "TRACKER_API_KEY_FILE"),
        )

        expected.forEach { (key, forms) ->
            assertEquals(forms, ConfigNames.variableForms(key), key.name)
            assertEquals(forms.map { "MY_BOT_$it" }, names.variables(key), key.name)
        }
    }

    @Test
    fun `a key's name is accepted or refused by its grammar`() {
        val accepted = listOf("a", "a1", "a.b", "a-1", "a-b.c-d", "shutdown.cancel-timeout")
        val refused = listOf(
            "", "A", "a.", ".a", "a..b", "a_b", "a-", "-a", "a--b", "1a", "a.1b", "a b", "\u00E4", "a\n",
        )

        accepted.forEach(ConfigNames::requireKeyName)
        refused.forEach { name ->
            assertEquals(
                "The key name $name is not valid: expected dot-separated segments of lowercase letters and digits, " +
                    "each starting with a letter, with single hyphens allowed inside a segment",
                assertFailsWith<IllegalArgumentException>(name) { ConfigNames.requireKeyName(name) }.message,
            )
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
