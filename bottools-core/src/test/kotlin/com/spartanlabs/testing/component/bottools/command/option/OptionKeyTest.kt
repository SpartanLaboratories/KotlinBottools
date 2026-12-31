package com.spartanlabs.testing.component.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.OptionKind
import com.spartanlabs.bottools.command.option.OptionValues
import com.spartanlabs.bottools.command.option.attachmentOption
import com.spartanlabs.bottools.command.option.booleanOption
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.mentionableOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.orInvoker
import com.spartanlabs.bottools.command.option.roleOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.option.textOption
import com.spartanlabs.bottools.command.option.userOption
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.notGiven
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.channel.ChannelType
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotEquals
import kotlin.test.assertNotSame
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [OptionKey]: what a factory declares, what the presence calls return, identity, its text, the
 * copies of what it was given, and whether it is required, is greedy and holds its default.
 */
class OptionKeyTest {

    private val text = stringOption("a", "d")

    private val every: List<OptionKey<*>> = listOf(
        text, textOption("a", "d", TextCodecs.boolean), integerOption("a", "d"), integerOption("a", "d", 1..10),
        numberOption("a", "d"), booleanOption("a", "d"), userOption("a", "d"), roleOption("a", "d"),
        channelOption("a", "d"), mentionableOption("a", "d"), attachmentOption("a", "d"),
    )

    @Test
    fun `each factory keeps the name and the description and says its kind`() {
        assertEquals(List(every.size) { "a" to "d" }, every.map { it.name to it.description })
        assertEquals(
            listOf(
                OptionKind.TEXT, OptionKind.TEXT, OptionKind.WHOLE_NUMBER, OptionKind.WHOLE_NUMBER, OptionKind.NUMBER,
                OptionKind.YES_NO, OptionKind.USER, OptionKind.ROLE, OptionKind.CHANNEL, OptionKind.MENTIONABLE,
                OptionKind.ATTACHMENT,
            ),
            every.map { it.kind },
        )
    }

    @Test
    fun `optional returns a new key and leaves the option as it was`() {
        val note = stringOption("note", "A note")
        val optional = note.optional()

        assertNotSame<OptionKey<*>>(note, optional)
        assertEquals(
            Triple(note.name, note.description, note.kind),
            Triple(optional.name, optional.description, optional.kind),
        )
        assertTrue(note.isRequired)
    }

    @Test
    fun `default returns a new key, and the last presence call decides`() {
        assertEquals("m", text.default("m").notGiven().getOrThrow())
        assertEquals("n", text.default("m").default("n").notGiven().getOrThrow())
        text.default("m").optional().notGiven().failedWith<ArgumentError.Missing>()
        text.notGiven().failedWith<ArgumentError.Missing>()
    }

    @Test
    fun `orInvoker and default take one another's place`() {
        val person = userOption("a", "d")

        assertEquals(UserId(42), person.default(UserId(7)).orInvoker().notGiven().getOrThrow())
        assertEquals(UserId(7), person.orInvoker().default(UserId(7)).notGiven().getOrThrow())
        person.orInvoker().optional().notGiven().failedWith<ArgumentError.Missing>()
    }

    @Test
    fun `two options declared alike are two keys`() {
        val other = stringOption("a", "d")

        assertNotEquals(text, other)
        assertEquals(2, setOf(text, other).size)
    }

    @Test
    fun `a key prints what it is and its name, and never its default`() {
        val note = stringOption("note", "A note").default("sentinel")

        assertEquals("Option(note)", note.toString())
        assertEquals("OptionalOption(note)", note.optional().toString())
    }

    @Test
    fun `the choices and kinds of channel given to a factory are copied`() {
        val kinds = mutableSetOf(ChannelType.TEXT, ChannelType.VOICE)
        val place = channelOption("a", "d", kinds)

        kinds.clear()

        assertChoicesCopied(Choice("Small", "s")) { stringOption("a", "d", it) }
        assertChoicesCopied(Choice("Yes", true)) { textOption("a", "d", TextCodecs.boolean, it) }
        assertChoicesCopied(Choice("One", 1L)) { integerOption("a", "d", choices = it) }
        assertChoicesCopied(Choice("One", 1)) { integerOption("a", "d", 1..10, it) }
        assertChoicesCopied(Choice("Half", 0.5)) { numberOption("a", "d", choices = it) }
        assertEquals(
            setOf(ChannelType.TEXT, ChannelType.VOICE),
            assertIs<OptionValues.Channel>(place.spec.values).types,
        )
    }

    @Test
    fun `a key is required only when nothing stands in for a value`() {
        assertTrue(text.isRequired)
        assertFalse(text.default("m").isRequired)
        assertFalse(text.optional().isRequired)
        assertFalse(userOption("a", "d").orInvoker().isRequired)
    }

    @Test
    fun `only a text option that was declared greedy is greedy`() {
        assertTrue(stringOption("a", "d", greedy = true).spec.values.isGreedy)
        assertTrue(textOption("a", "d", TextCodecs.boolean, greedy = true).spec.values.isGreedy)
        assertTrue(every.none { it.spec.values.isGreedy })
    }

    @Test
    fun `a default is held when it is a choice, or else inside the bounds`() {
        val count = integerOption("a", "d", 1..10)
        val size = stringOption("a", "d", listOf(Choice("Small", "s")))

        assertTrue(count.default(5).spec.holdsDefault)
        assertFalse(count.default(11).spec.holdsDefault)
        assertFalse(numberOption("a", "d", 0.5..2.0).default(Double.NaN).spec.holdsDefault)
        assertFalse(numberOption("a", "d").default(Double.NaN).spec.holdsDefault)
        assertFalse(text.default("").spec.holdsDefault)
        assertTrue(stringOption("a", "d", length = 0..3).default("").spec.holdsDefault)
        assertTrue(size.default("s").spec.holdsDefault)
        assertFalse(size.default("x").spec.holdsDefault)
        assertTrue(userOption("a", "d").orInvoker().spec.holdsDefault)
        assertTrue(text.spec.holdsDefault)
        assertTrue(textOption("a", "d", TextCodecs.boolean).default(true).spec.holdsDefault)
    }

    @Test
    fun `the spaces around a description are left out, and a name stays as it is`() {
        val person = userOption(" a ", "\t Who it is \n")

        listOf(person, person.optional(), person.default(UserId(7)), person.orInvoker()).forEach { key ->
            assertEquals(" a " to "Who it is", key.name to key.description)
        }
    }

    private fun <T : Any> assertChoicesCopied(choice: Choice<T>, declare: (List<Choice<T>>) -> OptionKey<T>) {
        val choices = mutableListOf(choice)
        val key = declare(choices)

        choices.clear()

        assertEquals(listOf(choice), key.spec.choices)
    }
}
