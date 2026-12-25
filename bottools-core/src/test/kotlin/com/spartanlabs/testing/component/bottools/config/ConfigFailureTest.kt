package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.config.ConfigFailure
import com.spartanlabs.bottools.config.ConfigProblem
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotEquals
//endregion

/**
 * Component tests - [ConfigFailure] and [ConfigProblem]: the message lists every problem, both are equal by their
 * content, and the list cannot be changed.
 */
class ConfigFailureTest {

    private val first = ConfigProblem("a", "BOT_A is not set")
    private val second = ConfigProblem(null, "The properties file x does not exist")

    @Test
    fun `the message lists every problem on a line of its own`() {
        assertEquals("The configuration has 1 problem:\n- BOT_A is not set", ConfigFailure(listOf(first)).message)
        assertEquals(
            "The configuration has 2 problems:\n- BOT_A is not set\n- The properties file x does not exist",
            ConfigFailure(listOf(first, second)).message,
        )
    }

    @Test
    fun `failures are equal by their problems, in order`() {
        assertEquals(ConfigFailure(listOf(first, second)), ConfigFailure(listOf(first, second)))
        assertEquals(ConfigFailure(listOf(first)).hashCode(), ConfigFailure(listOf(first)).hashCode())
        assertNotEquals(ConfigFailure(listOf(first, second)), ConfigFailure(listOf(second, first)))
    }

    @Test
    fun `problems are equal by key and message`() {
        val same = ConfigProblem("a", "BOT_A is not set")

        assertEquals(first, same)
        assertEquals(first.hashCode(), same.hashCode())
        assertNotEquals(first, ConfigProblem("b", "BOT_A is not set"))
        assertNotEquals(first, ConfigProblem("a", "BOT_B is not set"))
        assertEquals("ConfigProblem(key=a, message=BOT_A is not set)", first.toString())
    }

    @Test
    fun `the problems cannot be changed`() {
        val given = mutableListOf(first)
        val failure = ConfigFailure(given)

        given += second

        assertEquals(listOf(first), failure.problems)
        assertFailsWith<UnsupportedOperationException> { (failure.problems as MutableList<ConfigProblem>).add(second) }
    }
}
