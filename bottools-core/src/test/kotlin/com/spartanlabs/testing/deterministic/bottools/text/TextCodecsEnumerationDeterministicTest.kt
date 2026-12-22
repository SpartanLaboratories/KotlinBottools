package com.spartanlabs.testing.deterministic.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.text.Shade
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
//endregion

/**
 * Deterministic tests - both [TextCodecs.enumeration] factories over [Shade], by name and with the wire names `r`, `g`
 * and `Dk-Blue`: the literal constant or failure `decode` and `parse` give each text, and the literal text `encode`,
 * `format` and `expects` write.
 */
class TextCodecsEnumerationDeterministicTest {

    private val byName = TextCodecs.enumeration(Shade.entries)
    private val byWire = TextCodecs.enumeration(Shade.entries) {
        when (it) {
            Shade.Red -> "r"
            Shade.Green -> "g"
            Shade.DarkBlue -> "Dk-Blue"
        }
    }

    @Test
    fun `the by-name table`() {
        Shade.entries.forEach { assertEquals(Result.success(it), byName.decode(it.name), it.name) }
        listOf("red", "RED", "darkblue", "", "Red ", "Blue", "Purple").forEach {
            assertFailure(byName, byName.decode(it), it)
        }
        listOf(
            "red" to Shade.Red,
            "RED" to Shade.Red,
            "Red" to Shade.Red,
            " green " to Shade.Green,
            "darkblue" to Shade.DarkBlue,
            "DARKBLUE" to Shade.DarkBlue,
            "dArKbLuE" to Shade.DarkBlue,
        ).forEach { (text, value) -> assertEquals(Result.success(value), byName.parse(text), text) }
        listOf("dark blue", "dark_blue", "Re", "").forEach { assertFailure(byName, byName.parse(it), it) }
        assertEquals("Red", byName.encode(Shade.Red))
        assertEquals("DarkBlue", byName.encode(Shade.DarkBlue))
        assertEquals("red", byName.format(Shade.Red))
        assertEquals("darkblue", byName.format(Shade.DarkBlue))
        assertEquals("one of red, green, darkblue", byName.expects)
    }

    @Test
    fun `the by-wire-name table`() {
        assertEquals(Result.success(Shade.Red), byWire.decode("r"))
        assertEquals(Result.success(Shade.DarkBlue), byWire.decode("Dk-Blue"))
        listOf("R", "Red", "dk-blue").forEach { assertFailure(byWire, byWire.decode(it), it) }
        listOf("R" to Shade.Red, " r " to Shade.Red, "DK-BLUE" to Shade.DarkBlue, "dk-blue" to Shade.DarkBlue)
            .forEach { (text, value) -> assertEquals(Result.success(value), byWire.parse(text), text) }
        listOf("red", "DarkBlue").forEach { assertFailure(byWire, byWire.parse(it), it) }
        assertEquals("Dk-Blue", byWire.encode(Shade.DarkBlue))
        assertEquals("Dk-Blue", byWire.format(Shade.DarkBlue))
        assertEquals("r", byWire.format(Shade.Red))
        assertEquals("one of r, g, Dk-Blue", byWire.expects)
    }

    @Test
    fun `the two-entry table`() {
        val twoEntries = TextCodecs.enumeration(listOf(Shade.Red, Shade.Green))

        assertFailure(twoEntries, twoEntries.parse("darkblue"), "darkblue")
    }

    private fun assertFailure(codec: TextCodec<Shade>, result: Result<Shade>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }
}
