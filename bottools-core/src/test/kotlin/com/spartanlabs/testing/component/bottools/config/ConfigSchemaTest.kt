package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.config.messages
import com.spartanlabs.testing.support.bottools.config.problems
import com.spartanlabs.testing.support.bottools.logging.captureEvents
import com.spartanlabs.testing.support.bottools.logging.fields
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [ConfigSchema]: it refuses keys that one variable would set and names outside the grammar, orders
 * the problems, runs its checks and hands each value back by its key.
 */
@OptIn(ExperimentalBotToolsApi::class)
class ConfigSchemaTest {

    private val asIs = TextParser { Result.success(it) }

    @Test
    fun `two keys that one variable would set throw`() {
        val pairs = listOf(
            Triple(key("a.b"), key("a-b"), "The keys a.b and a-b are both set by the variable A_B"),
            Triple(key("a"), key("a"), "The keys a and a are both set by the variable A"),
            Triple(ConfigKey.secret("a"), key("a.file"), "The keys a and a.file are both set by the variable A_FILE"),
            Triple(key("a-file"), ConfigKey.secret("a"), "The keys a-file and a are both set by the variable A_FILE"),
        )

        pairs.forEach { (first, second, message) ->
            val made = assertFailsWith<IllegalArgumentException> { ConfigSchema.of(first, second) }
            val joined = assertFailsWith<IllegalArgumentException> { ConfigSchema.of(first) + ConfigSchema.of(second) }

            assertEquals(message, made.message)
            assertEquals(message, joined.message)
        }
        ConfigSchema.of(key("a"), key("a.file"))
    }

    @Test
    fun `a key's name and a reserved namespace are in the grammar`() {
        val refused = listOf(
            "", "A", "a.", ".a", "a..b", "a_b", "a-", "-a", "a--b", "1a", "a.1b", "a b", "\u00E4", "a\n",
        )

        refused.forEach { name ->
            assertFailsWith<IllegalArgumentException>("required $name") { key(name) }
            assertFailsWith<IllegalArgumentException>("defaulted $name") { ConfigKey.defaulted(name, asIs, "") }
            assertFailsWith<IllegalArgumentException>("secret $name") { ConfigKey.secret(name) }
            assertFailsWith<IllegalArgumentException>("reserving $name") { ConfigSchema.of().reserving(name) }
        }
        listOf("a", "a1", "a.b", "a-1", "a-b.c-d", "shutdown.cancel-timeout").forEach { name ->
            assertEquals("ConfigKey($name)", key(name).toString())
        }
    }

    @Test
    fun `problems come in the order of the keys, then of the checks`() {
        val (a, b) = listOf(key("a"), key("b"))
        val (c, d) = listOf(key("c"), key("d"))
        val first = ConfigSchema.of(a, b).checking(b) { problem(b, "first") }
        val second = ConfigSchema.of(c, d).checking(d) {
            problem(d, "second")
            problem(d, "third")
        }

        val read = (first + second).read(inputs(mapOf("BOT_B" to "1", "BOT_D" to "1")))

        assertEquals(
            listOf(
                "BOT_A is not set",
                "BOT_C is not set",
                "BOT_B is not valid: first",
                "BOT_D is not valid: second",
                "BOT_D is not valid: third",
            ),
            read.messages(),
        )
    }

    @Test
    fun `a check runs only when every key it names has a value`() {
        val a = key("a")
        val b = ConfigKey.defaulted("b", asIs, "x")
        val seen = mutableListOf<String>()
        val schema = ConfigSchema.of(a, b).checking(a, b) { seen += it[a] + it[b] }

        assertEquals(listOf("a"), schema.read(inputs()).problems().map { it.key })
        assertEquals(emptyList(), seen)

        assertTrue(schema.read(inputs(mapOf("BOT_A" to "1"))).isSuccess)
        assertEquals(listOf("1x"), seen)
    }

    @Test
    fun `a check's problem names the place of the value`() {
        val keys = arrayOf(
            key("a"), key("b"), ConfigKey.defaulted("c", asIs, "x"), ConfigKey.secret("d"), ConfigKey.secret("e"),
        )
        val schema = ConfigSchema.of(*keys).checking(*keys) { keys.forEach { key -> problem(key, "it is taken") } }
        val environment = mapOf("BOT_A" to "1", "BOT_D" to "1", "BOT_E_FILE" to "p")

        assertEquals(
            listOf(
                "BOT_A is not valid: it is taken",
                "bot.b in the properties file is not valid: it is taken",
                "BOT_C is not set, and its default is not valid: it is taken",
                "BOT_D is not valid: it is taken",
                "BOT_E_FILE is not valid: it is taken",
            ),
            schema.read(inputs(environment, mapOf("bot.b" to "1"))).messages(),
        )
    }

    @Test
    fun `a check sees and reports the keys it names only`() {
        val a = key("a")
        val b = key("b")
        val given = inputs(mapOf("BOT_A" to "1", "BOT_B" to "1"))
        val reading = ConfigSchema.of(a, b).checking(a) { it[b] }
        val reporting = ConfigSchema.of(a, b).checking(a) { problem(b, "x") }
        val throwing = ConfigSchema.of(a).checking(a) { error("x") }

        assertFailsWith<IllegalArgumentException> { reading.read(given) }
        assertFailsWith<IllegalArgumentException> { reporting.read(given) }
        assertFailsWith<IllegalArgumentException> { ConfigSchema.of(a).checking(b) { } }
        assertFailsWith<IllegalArgumentException> { ConfigSchema.of(a).checking { } }
        assertFailsWith<IllegalStateException> { throwing.read(given) }
    }

    @Test
    fun `values are taken by the very key that was read`() {
        val a = ConfigKey.required("a", TextCodecs.int(1..9))

        val values = ConfigSchema.of(a).read(inputs(mapOf("BOT_A" to "7"))).getOrThrow()

        assertEquals(7, values[a])
        assertFailsWith<IllegalArgumentException> { values[key("a")] }
        assertFailsWith<IllegalArgumentException> { values[key("b")] }
    }

    @Test
    fun `a schema is not changed by what is made from it`() {
        val a = key("a")
        val schema = ConfigSchema.of(a)

        schema.checking(a) { problem(a, "x") }
        schema.reserving("x")
        schema + ConfigSchema.of(key("b"))

        assertTrue(schema.read(inputs(mapOf("BOT_A" to "1"))).isSuccess)
    }

    @Test
    fun `a schema keeps the checks and the reserved namespaces of what it is made from`() {
        val (a, b) = listOf(key("a"), key("b"))
        val first = ConfigSchema.of(a).reserving("v")
            .checking(a) { problem(a, "first") }
            .checking(a) { problem(a, "again") }
        val second = ConfigSchema.of(b).reserving("w").checking(b) { problem(b, "second") }.reserving("x")
        val names = listOf("BOT_A", "BOT_B", "BOT_V_1", "BOT_W_1", "BOT_X_1", "BOT_Y_1")
        lateinit var messages: List<String>

        val records = captureEvents {
            messages = (first + second).read(inputs(names.associateWith { "1" })).messages()
        }

        assertEquals(
            listOf("BOT_A is not valid: first", "BOT_A is not valid: again", "BOT_B is not valid: second"),
            messages,
        )
        assertEquals(listOf<Any>("BOT_Y_1"), records.mapNotNull { it.fields.toMap()["config.unknown_name"] })
    }

    @Test
    fun `the inputs are copied`() {
        val (a, b) = listOf(key("a"), key("b"))
        val environment = mutableMapOf("BOT_A" to "1")
        val properties = mutableMapOf("bot.b" to "2")
        val given = inputs(environment, properties)

        environment.clear()
        properties.clear()

        val values = ConfigSchema.of(a, b).read(given).getOrThrow()
        assertEquals("1", values[a])
        assertEquals("2", values[b])
    }

    //region Helpers
    private fun key(name: String): ConfigKey<String> = ConfigKey.required(name, asIs)

    private fun inputs(
        environment: Map<String, String> = emptyMap(),
        properties: Map<String, String> = emptyMap(),
    ): ConfigInputs = ConfigInputs("BOT", environment, properties) { Result.success("s") }
    //endregion
}
