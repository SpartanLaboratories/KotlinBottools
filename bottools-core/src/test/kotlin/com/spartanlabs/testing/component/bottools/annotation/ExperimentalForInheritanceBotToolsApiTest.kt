package com.spartanlabs.testing.component.bottools.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.annotation.Documented
import java.lang.annotation.Retention as JvmRetention
import java.lang.annotation.RetentionPolicy
import java.lang.annotation.Target as JvmTarget
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [ExperimentalForInheritanceBotToolsApi] in isolation: its meta-annotations as the JVM sees them,
 * its lack of members and of targets, its opt-in gate at the error level with its message, its fully qualified name,
 * which the build's experimental-marker match must not catch, and its use as the gate of a type that is implemented
 * with an opt-in and called without one.
 */
class ExperimentalForInheritanceBotToolsApiTest {

    // An opt-in marker may not be a type argument, so the class is held as an annotation class.
    private val marker: Class<out Annotation> = ExperimentalForInheritanceBotToolsApi::class.java

    @Test fun `carries MustBeDocumented`() = assertTrue(marker.isAnnotationPresent(Documented::class.java))

    @Test
    fun `has binary retention`() {
        val retention = assertNotNull(marker.getAnnotation(JvmRetention::class.java))

        assertEquals(RetentionPolicy.CLASS, retention.value)
    }

    @Test fun `declares no members`() = assertTrue(marker.declaredMethods.isEmpty())

    @Test
    fun `its JVM target list is present and empty`() {
        val target = assertNotNull(marker.getAnnotation(JvmTarget::class.java))

        assertTrue(target.value.isEmpty(), target.value.toList().toString())
    }

    @Test
    fun `its opt-in gate is at the error level`() {
        // RequiresOptIn has binary retention, so its level is read from the class file, not by reflection.
        val text = classFileText(marker)

        assertTrue("kotlin/RequiresOptIn" in text, "no RequiresOptIn in the class file")
        assertTrue("ERROR" in text, "no ERROR level in the class file")
        assertFalse("WARNING" in text, "a WARNING level in the class file")
    }

    @Test
    fun `its class file holds the opt-in message`() {
        val text = classFileText(marker)

        assertTrue(
            "Implementing or delegating to this BotTools seam is Experimental and may change in a minor release. " +
                "Using the supplied implementations needs no opt-in. " +
                "Opt in with @OptIn(ExperimentalForInheritanceBotToolsApi::class)." in text,
            "the opt-in message is not in the class file",
        )
    }

    @Test
    fun `its fully qualified name is not caught by a match on the experimental marker's name`() {
        assertEquals("com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi", marker.name)
        assertFalse(marker.name.startsWith(ExperimentalBotToolsApi::class.java.name))
    }

    @Test
    fun `a gated type is implemented with an opt-in and called without one`() {
        val seam: GatedSeam = SuppliedSeam()

        assertEquals(42, seam.answer())
    }

    private companion object {
        // The class file's bytes as text, so its constant pool can be searched for names that reflection does not show.
        // ISO-8859-1 maps each byte to one char, so a search of the text is an exact search of the bytes.
        fun classFileText(type: Class<*>): String =
            assertNotNull(type.getResourceAsStream("${type.simpleName}.class"))
                .use { String(it.readBytes(), Charsets.ISO_8859_1) }
    }
}

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
private interface GatedSeam {
    fun answer(): Int
}

@OptIn(ExperimentalForInheritanceBotToolsApi::class)
private class SuppliedSeam : GatedSeam {
    override fun answer(): Int = 42
}
