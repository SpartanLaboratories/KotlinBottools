package com.spartanlabs.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

/**
 * The one grammar every BotTools name is checked by: the six names of this package, and the event and data-set names
 * that call it with their own bound.
 *
 * A name is one or more segments joined by `.`, each matching `[a-z][a-z0-9]*(_[a-z0-9]+)*`, and the whole text, dots
 * included, is at most a bound of characters long. Only ASCII is admitted. The length is checked before the text is
 * scanned, and the scan is a single pass with no allocation, so no input costs more than one comparison or one pass
 * over the bound.
 *
 * The grammar may loosen in a later release and never tighten, because a stored name that no longer parses is
 * unreadable.
 */
internal object NameSyntax {

    /** The longest name, in characters and dots included, of the six names and of `EventName`. */
    const val NAME_MAX_LENGTH: Int = 64

    /** Whether [text] is one or more `.`-joined segments in the grammar and at most [maxLength] characters long. */
    fun isValid(text: String, maxLength: Int): Boolean =
        text.length <= maxLength && text.fold(State.SegmentStart, ::step) == State.InSegment

    /** The phrase for what a name looks like when its bound is [maxLength]; constant for each bound, never the text. */
    fun expected(maxLength: Int): String =
        "one or more dot-separated segments of lowercase letters and digits, each starting with a letter, " +
            "with single underscores allowed inside a segment, at most $maxLength characters in all"

    /** Throws [IllegalArgumentException] with the constant message when [text] is not valid for [maxLength]. */
    fun requireValid(text: String, maxLength: Int) {
        require(isValid(text, maxLength)) { "The name is not valid: expected ${expected(maxLength)}" }
    }

    /** `Result.success(make(text))` for a valid text, else the failure of a [ValueFormatException] with the phrase. */
    inline fun <T> parse(text: String, maxLength: Int, make: (String) -> T): Result<T> =
        if (isValid(text, maxLength)) {
            Result.success(make(text))
        } else {
            Result.failure(ValueFormatException(expected(maxLength)))
        }

    /** Where the scan stands: at a segment's start, inside one, after an underscore, or past a refused character. */
    private enum class State { SegmentStart, InSegment, AfterUnderscore, Rejected }

    /** The state after [char] is read in [state]; [State.InSegment] is the only accepting state. */
    private fun step(state: State, char: Char): State = when (state) {
        State.SegmentStart -> if (char.isLowerAscii()) State.InSegment else State.Rejected
        State.InSegment -> when {
            char.isLowerAscii() || char.isDigitAscii() -> State.InSegment
            char == '_' -> State.AfterUnderscore
            char == '.' -> State.SegmentStart
            else -> State.Rejected
        }
        State.AfterUnderscore ->
            if (char.isLowerAscii() || char.isDigitAscii()) State.InSegment else State.Rejected
        State.Rejected -> State.Rejected
    }

    /** Whether this is an ASCII lowercase letter, `a` to `z`. */
    private fun Char.isLowerAscii(): Boolean = this in 'a'..'z'

    /** Whether this is an ASCII digit, `0` to `9`. */
    private fun Char.isDigitAscii(): Boolean = this in '0'..'9'
}
