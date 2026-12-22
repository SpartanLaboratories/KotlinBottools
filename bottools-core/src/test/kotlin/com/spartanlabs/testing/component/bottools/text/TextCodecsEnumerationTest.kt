package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.text.ClashingSpellings
import com.spartanlabs.testing.support.bottools.text.Shade
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertSame
//endregion

/**
 * Component tests - both [TextCodecs.enumeration] factories: they refuse empty entries, two spellings equal ignoring
 * ASCII case, a constant listed twice and a blank or padded wire name; an exception the wire name throws escapes the
 * factory as the same instance, whichever entry it throws for; the wire name is read once per entry, at build;
 * the entries are snapshotted; `encode` and `format` refuse a constant outside the entries; `decode` reads the stored
 * spelling exactly and `parse` any ASCII case of it and no Unicode fold; with a wire name the constant's name is not
 * read; and `format` is the lowered name, or the wire name exactly.
 */
class TextCodecsEnumerationTest {

    private val wireNames = mapOf(Shade.Red to "r", Shade.Green to "Green-Light", Shade.DarkBlue to "dk_blue")

    @Test
    fun `both factories refuse empty entries`() {
        assertFailsWith<IllegalArgumentException> { TextCodecs.enumeration(emptyList<Shade>()) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.enumeration(emptyList<Shade>()) { it.name } }
    }

    @Test
    fun `both factories refuse two spellings equal ignoring ASCII case and a constant listed twice`() {
        assertFailsWith<IllegalArgumentException> { TextCodecs.enumeration(ClashingSpellings.entries) }
        assertFailsWith<IllegalArgumentException> {
            TextCodecs.enumeration(listOf(Shade.Red, Shade.Green)) { if (it == Shade.Red) "a" else "A" }
        }
        assertFailsWith<IllegalArgumentException> { TextCodecs.enumeration(listOf(Shade.Red, Shade.Red)) }
        assertFailsWith<IllegalArgumentException> { TextCodecs.enumeration(listOf(Shade.Red, Shade.Red)) { "r" } }
    }

    @Test
    fun `the wire-name factory refuses a wire name that is empty, blank or padded`() {
        listOf("", " ", "\t", " r", "r ").forEach { wire ->
            assertFailsWith<IllegalArgumentException>("'$wire'") { TextCodecs.enumeration(listOf(Shade.Red)) { wire } }
        }
    }

    @Test
    fun `an exception the wire name throws escapes the factory as it is`() {
        val thrown = IllegalStateException("thrown by the wire name")
        listOf(Shade.Red, Shade.DarkBlue).forEach { failing ->
            val escaped = assertFailsWith<IllegalStateException>("$failing") {
                TextCodecs.enumeration(Shade.entries) { if (it == failing) throw thrown else wireNames.getValue(it) }
            }

            assertSame(thrown, escaped, "$failing")
        }
        val refusal = IllegalArgumentException("thrown by the wire name")
        val escaped = assertFailsWith<IllegalArgumentException> {
            TextCodecs.enumeration(listOf(Shade.Red)) { throw refusal }
        }

        assertSame(refusal, escaped)
    }

    @Test
    fun `the wire name is called exactly once per entry, at build`() {
        val calls = mutableListOf<Shade>()
        val codec = TextCodecs.enumeration(Shade.entries) { calls += it; wireNames.getValue(it) }

        assertEquals(Shade.entries.toList(), calls)
        codec.encode(Shade.Red)
        codec.format(Shade.Green)
        codec.decode("dk_blue")
        codec.parse("R")
        assertEquals(Shade.entries.toList(), calls)
    }

    @Test
    fun `a later change to the list passed in does not change the codec`() {
        val entries = mutableListOf(Shade.Red, Shade.Green)
        val codec = TextCodecs.enumeration(entries)

        entries += Shade.DarkBlue
        entries.remove(Shade.Red)

        assertEquals(Result.success(Shade.Red), codec.decode("Red"))
        assertFailure(codec, codec.decode("DarkBlue"), "DarkBlue")
        assertEquals("one of red, green", codec.expects)
    }

    @Test
    fun `encode and format refuse a constant outside the entries`() {
        val byName = TextCodecs.enumeration(listOf(Shade.Red, Shade.Green))
        val byWire = TextCodecs.enumeration(listOf(Shade.Red, Shade.Green)) { wireNames.getValue(it) }

        listOf(byName, byWire).forEach { codec ->
            val encoded = assertFailsWith<IllegalArgumentException> { codec.encode(Shade.DarkBlue) }
            assertFailsWith<IllegalArgumentException> { codec.format(Shade.DarkBlue) }
            assertEquals("The value cannot be held by this codec: expected ${codec.expects}", encoded.message)
        }
    }

    @Test
    fun `decode reads the stored spelling exactly and parse reads any ASCII case of it`() {
        val codec = TextCodecs.enumeration(Shade.entries)

        assertEquals(Result.success(Shade.DarkBlue), codec.decode("DarkBlue"))
        assertFailure(codec, codec.decode("darkblue"), "darkblue")
        assertEquals(Result.success(Shade.DarkBlue), codec.parse(" DARKBLUE "))
        assertEquals(Result.success(Shade.DarkBlue), codec.parse("darkBLUE"))
    }

    @Test
    fun `parse applies no Unicode case fold`() {
        // U+212A is the Kelvin sign, which a Unicode fold lowers to k.
        val codec = TextCodecs.enumeration(listOf(Shade.Red)) { "k" }

        assertEquals(Result.success(Shade.Red), codec.parse("K"))
        assertFailure(codec, codec.parse("\u212A"), "Kelvin sign")
    }

    @Test
    fun `with a wire name the constant's name is not read`() {
        val codec = TextCodecs.enumeration(Shade.entries) { wireNames.getValue(it) }

        listOf("Red", "red", "DarkBlue", "Green").forEach {
            assertFailure(codec, codec.decode(it), it)
            assertFailure(codec, codec.parse(it), it)
        }
        assertEquals(Result.success(Shade.Green), codec.parse("green-light"))
    }

    @Test
    fun `format is the lowered name, or the wire name exactly`() {
        assertEquals("darkblue", TextCodecs.enumeration(Shade.entries).format(Shade.DarkBlue))
        val byWire = TextCodecs.enumeration(Shade.entries) { wireNames.getValue(it) }

        assertEquals("Green-Light", byWire.format(Shade.Green))
    }

    private fun assertFailure(codec: TextCodec<Shade>, result: Result<Shade>, context: String) {
        val failure = result.exceptionOrNull()

        assertIs<ValueFormatException>(failure, context)
        assertEquals(codec.expects, failure.expected, context)
    }
}
