package com.spartanlabs.testing.component.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.BoundArguments
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.testing.support.bottools.command.option.failedWith
import com.spartanlabs.testing.support.bottools.command.option.notGiven
import com.spartanlabs.testing.support.bottools.command.option.typed
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertSame
//endregion

/** Component tests - [BoundArguments]: the values of an invocation by their option. */
class BoundArgumentsTest {

    private val text = stringOption("a", "d")
    private val count = integerOption("n", "d").optional()

    @Test
    fun `a required option's value is read`() {
        assertEquals("x", BoundArguments(mapOf(text to text.typed("x")))[text])
    }

    @Test
    fun `a given optional value is a success`() {
        assertEquals(Result.success(5L), BoundArguments(mapOf(count to count.typed("5"))).optional(count))
    }

    @Test
    fun `an absent optional value is Missing and names the option`() {
        val absent = BoundArguments(mapOf(count to count.notGiven())).optional(count)

        assertSame(count, absent.failedWith<ArgumentError.Missing>().option)
    }

    @Test
    fun `a required option whose binding failed throws the failure it holds`() {
        val arguments = BoundArguments(mapOf(text to text.notGiven()))

        assertSame(text, assertFailsWith<ArgumentError.Missing> { arguments[text] }.option)
    }

    @Test
    fun `an option that is not declared cannot be read`() {
        val arguments = BoundArguments(mapOf(text to text.typed("x"), count to count.typed("5")))

        val required = assertFailsWith<IllegalArgumentException> { arguments[stringOption("b", "d")] }
        val optional = assertFailsWith<IllegalArgumentException> {
            arguments.optional(stringOption("c", "d").optional())
        }

        assertEquals("The option b is not declared by this command", required.message)
        assertEquals("The option c is not declared by this command", optional.message)
    }

    @Test
    fun `two options declared alike are told apart`() {
        val alike = stringOption("a", "d")
        val arguments = BoundArguments(mapOf(text to text.typed("x")))

        assertEquals("x", arguments[text])
        assertFailsWith<IllegalArgumentException> { arguments[alike] }
    }
}
