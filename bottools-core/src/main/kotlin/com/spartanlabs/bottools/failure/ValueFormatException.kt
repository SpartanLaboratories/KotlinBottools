package com.spartanlabs.bottools.failure

/**
 * The failure of text that does not parse.
 *
 * [expected] says what was expected, for the person who typed the text. It never holds, quotes or derives from the
 * input, so a secret's text cannot reach a message.
 *
 * There is no cause, by design: a parser's own exception quotes the input in its message. A subclass that adds a cause
 * takes it from its own parser, never from a parse of secret text.
 *
 * The instance is stackless, as every [BotToolsException] is. The class is open, so a codec may refine it.
 *
 * @property expected a phrase for what was expected, such as "a whole number from 1 to 10".
 * @throws IllegalArgumentException if [expected] is blank.
 */
public open class ValueFormatException(public val expected: String) :
    BotToolsException("The text is not valid: expected $expected") {

    init {
        require(expected.isNotBlank()) { "The expected value must not be blank" }
    }
}
