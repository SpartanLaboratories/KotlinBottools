package com.spartanlabs.testing.nonfunctional.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.attachmentOption
import com.spartanlabs.bottools.command.option.booleanOption
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.mentionableOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.roleOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.option.textOption
import com.spartanlabs.bottools.command.option.userOption
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.notGiven
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 3. Utility / Catch-all
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.minutes
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
//endregion

/**
 * Non-functional tests - the privacy of the command options: no failure holds what a person typed, and no key prints
 * its default.
 */
class OptionPrivacyNonFunctionalTest {

    @Test
    fun `no failure of a typed argument holds the typed text`() {
        val period = TextCodecs.duration(1.minutes..24.hours)
        val options: List<OptionKey<*>> = listOf(
            integerOption("a", "d"), integerOption("a", "d", 1..10), numberOption("a", "d"), booleanOption("a", "d"),
            userOption("a", "d"), roleOption("a", "d"), channelOption("a", "d"), mentionableOption("a", "d"),
            attachmentOption("a", "d"), textOption("a", "d", period), stringOption("a", "d", length = 1..3),
            stringOption("a", "d", listOf(Choice("Small", "s"))),
            integerOption("a", "d", 1..10, listOf(Choice("One", 1))),
            textOption("a", "d", period, listOf(Choice("an hour", 1.hours))),
        )

        options.forEach { assertHoldsNoSecret(it.typed(SECRET).failedWith()) }
    }

    @Test
    fun `a parser that quotes the text in its own exception leaks nothing`() {
        val option = textOption("a", "d", TextParser<String> { Result.failure(IllegalArgumentException("not $it")) })
        val error = option.typed(SECRET).failedWith<ArgumentError.Unparseable>()

        assertEquals("a valid value", error.expected)
        assertHoldsNoSecret(error)
    }

    @Test
    fun `a key and its failures print nothing of its default`() {
        val option = stringOption("a", "d", length = 1..3).default(SECRET)

        listOf(option, option.optional()).forEach { assertFalse(SECRET in it.toString()) }
        assertHoldsNoSecret(option.typed("abcd").failedWith())
        assertHoldsNoSecret(option.optional().notGiven().failedWith())
    }

    private fun assertHoldsNoSecret(error: ArgumentError) {
        val texts = listOf(error.message, error.toString()) + when (error) {
            is ArgumentError.Missing -> listOf(error.option.toString())
            is ArgumentError.Unparseable -> listOf(error.option.toString(), error.expected)
            is ArgumentError.OutOfRange -> listOf(error.option.toString())
            is ArgumentError.NotAChoice -> error.choices + error.option.toString()
            is ArgumentError.TooMany, is ArgumentError.UnclosedQuote -> emptyList()
            is ArgumentError.UnknownSubcommand -> error.candidates
        }

        texts.forEach { assertFalse(SECRET in it.orEmpty()) }
        assertNull(error.cause)
    }

    private companion object {
        private const val SECRET = "sentinel-Zx9"
    }
}
