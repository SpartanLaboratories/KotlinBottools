package com.spartanlabs.testing.component.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.OptionKind
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Method
import java.lang.reflect.Modifier
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Component tests - the public surface of the option functions: exactly the eleven factories by name and parameter
 * types, their methods for default arguments, `orInvoker` alone beside the keys, and the nine kinds in order.
 */
class OptionsSurfaceTest {

    // The class Kotlin makes for the top-level functions of OptionFactories.kt.
    private val factories = publicMethods("OptionFactoriesKt")

    @Test
    fun `the public methods are exactly the eleven factories`() {
        assertEquals(
            listOf(
                "attachmentOption(String, String)",
                "booleanOption(String, String)",
                "channelOption(String, String, Set)",
                "integerOption(String, String, IntRange, List)",
                "integerOption(String, String, LongRange, List)",
                "mentionableOption(String, String)",
                "numberOption(String, String, ClosedRange, List)",
                "roleOption(String, String)",
                "stringOption(String, String, List, IntRange, boolean)",
                "textOption(String, String, TextParser, List, boolean)",
                "userOption(String, String)",
            ),
            // Kotlin ends the name of a method for default arguments in $default.
            factories.filterNot { it.name.endsWith("\$default") }.map(::signature).sorted(),
        )
    }

    @Test
    fun `six factories have a method for default arguments`() {
        assertEquals(
            listOf("channelOption", "integerOption", "integerOption", "numberOption", "stringOption", "textOption"),
            factories.map { it.name }.filter { it.endsWith("\$default") }.map { it.removeSuffix("\$default") }.sorted(),
        )
    }

    @Test
    fun `orInvoker is the one function beside the keys`() {
        assertEquals(listOf("orInvoker(Option)"), publicMethods("OptionKeyKt").map(::signature))
    }

    @Test
    fun `the kinds are the nine constants in their order`() {
        assertEquals(
            listOf(
                "TEXT", "WHOLE_NUMBER", "NUMBER", "YES_NO", "USER", "ROLE", "CHANNEL", "MENTIONABLE", "ATTACHMENT",
            ),
            OptionKind.entries.map { it.name },
        )
    }

    private fun publicMethods(name: String): List<Method> =
        Class.forName("com.spartanlabs.bottools.command.option.$name").declaredMethods
            .filter { Modifier.isPublic(it.modifiers) }

    private fun signature(method: Method): String =
        method.name + method.parameterTypes.joinToString(", ", "(", ")") { it.simpleName }
}
