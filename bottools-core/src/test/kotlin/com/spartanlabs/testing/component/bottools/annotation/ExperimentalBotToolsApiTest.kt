package com.spartanlabs.testing.component.bottools.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.annotation.Documented
import java.lang.annotation.ElementType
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
import kotlin.test.assertNull
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [ExperimentalBotToolsApi] in isolation: the targets it applies to, its meta-annotations
 * as the JVM sees them, its lack of members, its opt-in gate at the error level, and its fully qualified
 * name, which the build names as the marker left out of the API dumps.
 */
@OptIn(ExperimentalBotToolsApi::class)
class ExperimentalBotToolsApiTest {

    // An opt-in marker may not be a type argument, so the class is held as an annotation class.
    private val marker: Class<out Annotation> = ExperimentalBotToolsApi::class.java

    @Test
    fun `applies to a class, a function, a property, a constructor and a type alias`() {
        val marked: ExperimentalName = "probe"
        val probe = ExperimentalProbe()

        assertEquals(1, probe.marked())
        assertEquals(2, probe.markedProperty)
        assertEquals("probe", marked)
    }

    @Test
    fun `carries MustBeDocumented`() {
        assertTrue(marker.isAnnotationPresent(Documented::class.java))
    }

    @Test
    fun `has binary retention, so a use is invisible at run time`() {
        val retention = assertNotNull(marker.getAnnotation(JvmRetention::class.java))

        assertEquals(RetentionPolicy.CLASS, retention.value)
        assertNull(ExperimentalProbe::class.java.getAnnotation(ExperimentalBotToolsApi::class.java))
    }

    @Test
    fun `declares no members`() {
        assertTrue(marker.declaredMethods.isEmpty())
    }

    @Test
    fun `its JVM targets include types, methods and constructors`() {
        val target = assertNotNull(marker.getAnnotation(JvmTarget::class.java))
        val expected = setOf(ElementType.TYPE, ElementType.METHOD, ElementType.CONSTRUCTOR)

        assertTrue(target.value.toSet().containsAll(expected), target.value.toList().toString())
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
    fun `its fully qualified name is the one the build names as the experimental marker`() {
        assertEquals("com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi", marker.name)
    }

    private companion object {
        // The class file's bytes as text, so its constant pool can be searched for names that reflection does not show.
        fun classFileText(type: Class<*>): String =
            assertNotNull(type.getResourceAsStream("${type.simpleName}.class"))
                .use { String(it.readBytes(), Charsets.ISO_8859_1) }
    }
}

@ExperimentalBotToolsApi
private typealias ExperimentalName = String

@ExperimentalBotToolsApi
private class ExperimentalProbe @ExperimentalBotToolsApi constructor() {
    @ExperimentalBotToolsApi
    val markedProperty: Int = 2

    @ExperimentalBotToolsApi
    fun marked(): Int = markedProperty - 1
}
