package com.spartanlabs.testing.deterministic.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.text.Shade
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.minutes
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Deterministic tests - the literal phrase `expects` of every supplied codec of [TextCodecs], which every failure of
 * the codec carries.
 */
class TextCodecsPhrasesDeterministicTest {

    @Test
    fun `the phrase table`() {
        assertEquals("true or false", TextCodecs.boolean.expects)
        assertEquals("a text that is not blank, at most 100 characters long", TextCodecs.text(100).expects)
        assertEquals("a whole number from 1 to 10", TextCodecs.int(1..10).expects)
        assertEquals("a whole number from -5 to 5", TextCodecs.long(-5L..5L).expects)
        assertEquals("a guild id", TextCodecs.guildId.expects)
        assertEquals("a user id or mention", TextCodecs.userId.expects)
        assertEquals("a channel id or mention", TextCodecs.channelId.expects)
        assertEquals("a role id or mention", TextCodecs.roleId.expects)
        assertEquals("a message id", TextCodecs.messageId.expects)
        assertEquals("a duration from 1m to 7d", TextCodecs.duration(1.minutes..7.days).expects)
        assertEquals("one of red, green, darkblue", TextCodecs.enumeration(Shade.entries).expects)
        assertEquals(
            "one of r, g, Dk-Blue",
            TextCodecs.enumeration(Shade.entries) {
                when (it) {
                    Shade.Red -> "r"
                    Shade.Green -> "g"
                    Shade.DarkBlue -> "Dk-Blue"
                }
            }.expects,
        )
        assertEquals(
            "a list of 0 to 3 items separated by commas, each a whole number from 1 to 9",
            TextCodecs.list(TextCodecs.int(1..9), 0..3).expects,
        )
        assertEquals(
            "a list of 1 to 2 items separated by commas, each a list of 1 to 3 items separated by commas, " +
                "each a whole number from 1 to 9",
            TextCodecs.list(TextCodecs.list(TextCodecs.int(1..9), 1..3), 1..2).expects,
        )
    }
}
