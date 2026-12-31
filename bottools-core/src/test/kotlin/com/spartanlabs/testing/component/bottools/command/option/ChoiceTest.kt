package com.spartanlabs.testing.component.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.Choice
//endregion

//region 3. Utility / Catch-all
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.hours
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
//endregion

/** Component tests - [Choice]: its name, its equality, its hash and its text. */
class ChoiceTest {

    private val hour = Choice("an hour", 1.hours)

    @Test
    fun `choices of one name and value are equal and hash alike`() {
        assertEquals(Choice("an hour", 1.hours), hour)
        assertEquals(Choice("an hour", 1.hours).hashCode(), hour.hashCode())
    }

    @Test
    fun `choices that differ in name or value are not equal`() {
        assertNotEquals(Choice("An hour", 1.hours), hour)
        assertNotEquals(Choice("an hour", 2.hours), hour)
        assertNotEquals<Any>("an hour", hour)
    }

    @Test
    fun `a choice prints its name and value`() {
        assertEquals("Choice(name=an hour, value=1h)", hour.toString())
    }

    @Test
    fun `the spaces around a name are left out, and a value stays as it is`() {
        val padded = Choice("\t  an hour \n", " 1h ")

        assertEquals("an hour", padded.name)
        assertEquals(" 1h ", padded.value)
        assertEquals(Choice("an hour", " 1h "), padded)
        assertEquals("", Choice(" \u00A0", 1.hours).name)
    }
}
