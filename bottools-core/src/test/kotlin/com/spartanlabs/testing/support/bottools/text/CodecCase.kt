package com.spartanlabs.testing.support.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.microseconds
import kotlin.time.Duration.Companion.milliseconds
import kotlin.time.Duration.Companion.nanoseconds
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotSame
import kotlin.test.assertNull
import kotlin.test.assertTrue
//endregion

/**
 * One supplied codec with its chosen values, as the cross-codec tests of every set iterate them: the three assertions
 * keep the codec's type inside the class, so no test needs a cast, and [ALL] names every supplied codec.
 *
 * @param T the type of the values the codec holds.
 * @property name the row's name, for failure messages.
 * @property codec the codec.
 * @property values values a person can type: each round-trips through every form.
 * @property invalid texts that fail both `decode` and `parse`.
 * @property unheld values `encode` and `format` must refuse.
 */
internal class CodecCase<T : Any>(
    val name: String,
    val codec: TextCodec<T>,
    val values: List<T>,
    val invalid: List<String>,
    val unheld: List<T>,
) {

    override fun toString(): String = name

    /**
     * Every value is read back as itself from its stored form, its stored form is written back unchanged and the same
     * on two calls, and `parse` reads it back from its shown form and from its stored form.
     */
    fun assertRoundTrips() {
        values.forEach { value ->
            val stored = codec.encode(value)
            val context = "$name of $value"

            assertEquals(Result.success(value), codec.decode(stored), context)
            assertEquals(stored, codec.encode(codec.decode(stored).getOrThrow()), context)
            assertEquals(Result.success(value), codec.parse(codec.format(value)), context)
            assertEquals(Result.success(value), codec.parse(stored), context)
            assertEquals(stored, codec.encode(value), context)
        }
    }

    /**
     * Every invalid text is a failure of `decode` and of `parse`, never a throw: a new, stackless
     * [ValueFormatException] with no cause, whose `expected` is the codec's phrase, whose message is
     * `The text is not valid: expected <phrase>`, and whose message and phrase hold no part of the sentinel.
     */
    fun assertRejectsInvalid() {
        invalid.forEach { text ->
            listOf(codec::decode, codec::parse).forEach { read ->
                val context = "$name of ${text.take(CONTEXT_LENGTH)}"
                val failure = read(text).exceptionOrNull()
                val again = read(text).exceptionOrNull()

                assertIs<ValueFormatException>(failure, context)
                assertEquals(codec.expects, failure.expected, context)
                assertEquals("The text is not valid: expected ${failure.expected}", failure.message, context)
                assertNull(failure.cause, context)
                assertTrue(failure.stackTrace.isEmpty(), context)
                assertNotSame(failure, again, context)
                assertHoldsNoSentinel(failure.message.orEmpty(), context)
                assertHoldsNoSentinel(failure.expected, context)
            }
        }
    }

    /** `encode` and `format` refuse every unheld value with an `IllegalArgumentException` whose message omits it. */
    fun assertRefusesUnheld() {
        unheld.forEach { value ->
            val context = "$name of $value"
            val encoded = assertFailsWith<IllegalArgumentException>(context) { codec.encode(value) }
            val formatted = assertFailsWith<IllegalArgumentException>(context) { codec.format(value) }

            listOf(encoded.message.orEmpty(), formatted.message.orEmpty()).forEach { message ->
                val shown = value.toString()
                // A blank text is contained in every message, so only a value shown as a non-blank text is looked for.
                if (shown.isNotBlank()) assertFalse(message.contains(shown), "$context: $message")
            }
        }
    }

    companion object {

        /** The sentinel text that no row accepts. */
        const val SENTINEL: String = "SECRET-token-Zx9"

        // The parts of the sentinel, any of which in a message would show the input leaked.
        private val sentinelParts = listOf("secret", "token", "zx9")

        // The longest part of a text a failure message of a test names.
        private const val CONTEXT_LENGTH: Int = 40

        // U+1F600, one code point of two UTF-16 units.
        private const val EMOJI: String = "\uD83D\uDE00"

        private val wireNames = mapOf(Shade.Red to "r", Shade.Green to "Green-Light", Shade.DarkBlue to "dk_blue")

        private val idValues = listOf(1L, 175928847299117063L, Long.MAX_VALUE, Long.MIN_VALUE, -1L)

        private val idInvalid = listOf("", SENTINEL, "0", "00", "+1", "-1", "18446744073709551616", "<@0>")

        /**
         * Asserts that [shown] holds no part of the sentinel, in either case.
         *
         * @param shown the text to search; the assertion fails when it holds any part of [SENTINEL] in either case.
         * @param context the failure message's prefix, naming the row and the input.
         */
        fun assertHoldsNoSentinel(shown: String, context: String) {
            sentinelParts.forEach { part -> assertFalse(shown.contains(part, ignoreCase = true), "$context: $shown") }
        }

        /** Every supplied codec, each with its chosen values. */
        val ALL: List<CodecCase<*>> = listOf(
            CodecCase(
                "boolean",
                TextCodecs.boolean,
                listOf(true, false),
                listOf("", SENTINEL, "yess", "2", "t"),
                emptyList(),
            ),
            CodecCase(
                "text",
                TextCodecs.text(5),
                listOf("a", "abcde", EMOJI.repeat(5), "a" + EMOJI.repeat(4), "a,b", "a\\b", "x\ny"),
                listOf("", SENTINEL, "   ", "abcdef"),
                listOf("", "   ", "abcdef", EMOJI.repeat(6)),
            ),
            CodecCase(
                "int",
                TextCodecs.int(-10..10),
                listOf(-10, -1, 0, 1, 10),
                listOf("", SENTINEL, "11", "+-7", "007", "-0", "1.0"),
                listOf(11, -11),
            ),
            CodecCase(
                "int, full range",
                TextCodecs.int(Int.MIN_VALUE..Int.MAX_VALUE),
                listOf(Int.MIN_VALUE, Int.MAX_VALUE),
                listOf("", SENTINEL, "2147483648", "0x10"),
                emptyList(),
            ),
            CodecCase(
                "long, full range",
                TextCodecs.long(Long.MIN_VALUE..Long.MAX_VALUE),
                listOf(Long.MIN_VALUE, -1L, 0L, Long.MAX_VALUE),
                listOf("", SENTINEL, "9223372036854775808"),
                emptyList(),
            ),
            CodecCase("long", TextCodecs.long(0L..9L), listOf(0L, 9L), listOf("", SENTINEL, "10"), listOf(10L)),
            CodecCase("guildId", TextCodecs.guildId, idValues.map { GuildId(it) }, idInvalid + "<@1>", emptyList()),
            CodecCase("userId", TextCodecs.userId, idValues.map { UserId(it) }, idInvalid + "<@&1>", emptyList()),
            CodecCase(
                "channelId",
                TextCodecs.channelId,
                idValues.map { ChannelId(it) },
                idInvalid + "<@1>",
                emptyList(),
            ),
            CodecCase("roleId", TextCodecs.roleId, idValues.map { RoleId(it) }, idInvalid + "<@1>", emptyList()),
            CodecCase(
                "messageId",
                TextCodecs.messageId,
                idValues.map { MessageId(it) },
                idInvalid + "<#1>",
                emptyList(),
            ),
            CodecCase(
                "duration",
                TextCodecs.duration(1.nanoseconds..365.days),
                listOf<Duration>(
                    1.nanoseconds,
                    1500.microseconds,
                    140.884.milliseconds,
                    1.seconds,
                    1.5.seconds,
                    90.seconds,
                    36.hours,
                    7.days,
                    1.days + 1.nanoseconds,
                    365.days,
                ),
                listOf("", SENTINEL, "0s", "-5s", "Infinity", "10", "366d"),
                listOf(Duration.ZERO, (-1).seconds, Duration.INFINITE, 366.days),
            ),
            CodecCase(
                "enumeration by name",
                TextCodecs.enumeration(Shade.entries),
                Shade.entries.toList(),
                listOf("", SENTINEL, "Purple", "dark blue"),
                emptyList(),
            ),
            CodecCase(
                "enumeration by name, two entries",
                TextCodecs.enumeration(listOf(Shade.Red, Shade.Green)),
                listOf(Shade.Red, Shade.Green),
                listOf("", SENTINEL, "DarkBlue"),
                listOf(Shade.DarkBlue),
            ),
            CodecCase(
                "enumeration by wire name",
                TextCodecs.enumeration(Shade.entries) { wireNames.getValue(it) },
                Shade.entries.toList(),
                listOf("", SENTINEL, "Red", "DarkBlue"),
                emptyList(),
            ),
            CodecCase(
                "enumeration by wire name, two entries",
                TextCodecs.enumeration(listOf(Shade.Red, Shade.Green)) { wireNames.getValue(it) },
                listOf(Shade.Red, Shade.Green),
                listOf("", SENTINEL, "dk_blue"),
                listOf(Shade.DarkBlue),
            ),
            CodecCase(
                "list of ints",
                TextCodecs.list(TextCodecs.int(1..9), 0..3),
                listOf(emptyList(), listOf(1), listOf(1, 2, 3)),
                listOf(SENTINEL, "1,,2", "1,2,3,4", "a", ","),
                listOf(listOf(1, 2, 3, 4), listOf(10)),
            ),
            CodecCase(
                "list of text",
                TextCodecs.list(TextCodecs.text(10), 1..4),
                listOf(listOf("a,b"), listOf("a", "c\\d"), listOf("e, f", "g\\,h", ",")),
                listOf("", SENTINEL, "a,,b", "a\\"),
                listOf(emptyList(), listOf("", "a"), listOf("a", "b", "c", "d", "e")),
            ),
            CodecCase(
                "list of role ids",
                TextCodecs.list(TextCodecs.roleId, 1..3),
                listOf(listOf(RoleId(1L)), listOf(RoleId(1L), RoleId(-1L))),
                listOf("", SENTINEL, "0", "<@&1>,"),
                listOf(emptyList()),
            ),
            CodecCase(
                "list of enums",
                TextCodecs.list(TextCodecs.enumeration(Shade.entries), 0..3),
                listOf(emptyList(), listOf(Shade.Red), listOf(Shade.DarkBlue, Shade.Green)),
                listOf(SENTINEL, "Purple", "Red,,Green"),
                emptyList(),
            ),
            CodecCase(
                "nested list",
                TextCodecs.list(TextCodecs.list(TextCodecs.int(1..9), 1..3), 1..2),
                listOf(listOf(listOf(1, 2), listOf(3)), listOf(listOf(9))),
                listOf("", SENTINEL, "0"),
                listOf(listOf(emptyList())),
            ),
        )
    }
}
