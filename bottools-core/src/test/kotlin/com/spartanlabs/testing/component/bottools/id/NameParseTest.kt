package com.spartanlabs.testing.component.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.testing.support.bottools.id.NameKind
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the `parse` of the seven names, each through [NameKind.ALL]: it gives the value the constructor
 * builds for a text in the grammar and reads a name's `toString()` back to it; for any other text, padded or upper case
 * included, it returns a stackless [ValueFormatException] whose phrase is one string across the seven and the
 * constructor's own, and it never throws, whatever the input.
 */
class NameParseTest {

    private val valid = listOf("a", "dota2", "dota2.matches", "reactionroles.default_role", "a".repeat(64))

    // "\uFF41" is U+FF41, the fullwidth a.
    private val invalid = listOf("", "Zq9xW", "a..b", "a__b", "2fast", "a-b", " a", "\uFF41", "a".repeat(65))

    // Each must fail without a throw: empty, a lone surrogate, NUL, past the bound and oversized.
    private val hostile = listOf("", "\uD835", "\u0000", "a".repeat(70), "a".repeat(1_000_000))

    private fun failureOf(kind: NameKind, text: String): ValueFormatException {
        val failure = kind.parse(text).exceptionOrNull()

        assertIs<ValueFormatException>(failure, "$kind of ${text.take(20)}")
        return failure
    }

    @Test
    fun `parse of a valid text is the value the constructor builds`() {
        NameKind.ALL.forEach { kind ->
            valid.forEach { text ->
                assertEquals(Result.success(kind.create(text)), kind.parse(text), "$kind of $text")
            }
        }
    }

    @Test
    fun `parse reads a name's toString back to the name`() {
        NameKind.ALL.forEach { kind ->
            valid.forEach { text ->
                val name = kind.create(text)

                assertEquals(Result.success(name), kind.parse(name.toString()), "$kind of $text")
            }
        }
    }

    @Test
    fun `every invalid text fails with the one phrase, the constructor's own`() {
        // The phrase is taken from the constructor's own message, so the failures of parse are checked against its
        // wording.
        val constructorPhrase = assertFailsWith<IllegalArgumentException> { NameKind.ALL.first().create("A") }
            .message.orEmpty().removePrefix("The name is not valid: expected ")
        val phrases = NameKind.ALL.flatMap { kind -> invalid.map { text -> failureOf(kind, text).expected } }.toSet()

        assertEquals(setOf(constructorPhrase), phrases)
    }

    @Test
    fun `parse does not trim and does not fold case`() {
        NameKind.ALL.forEach { kind ->
            listOf(" a", "a ", "a\n").forEach { text -> failureOf(kind, text) }
            failureOf(kind, "Dota2")
            assertTrue(kind.parse("dota2").isSuccess, kind.typeName)
        }
    }

    @Test
    fun `parse never throws for hostile input`() {
        NameKind.ALL.forEach { kind -> hostile.forEach { text -> failureOf(kind, text) } }
    }

    @Test
    fun `the failure is a stackless BotToolsException`() {
        NameKind.ALL.forEach { kind ->
            val failure = failureOf(kind, "Dota2")

            assertIs<BotToolsException>(failure)
            assertTrue(failure.stackTrace.isEmpty(), kind.typeName)
        }
    }

    @Test
    fun `the failure's message names the phrase and holds no input`() {
        NameKind.ALL.forEach { kind ->
            listOf("Zq9xW", "Secret.Token", "x__y-z").forEach { text ->
                val failure = failureOf(kind, text)

                assertEquals("The text is not valid: expected ${failure.expected}", failure.message)
                assertFalse(text in failure.message.orEmpty(), "$kind of $text")
            }
        }
    }
}
