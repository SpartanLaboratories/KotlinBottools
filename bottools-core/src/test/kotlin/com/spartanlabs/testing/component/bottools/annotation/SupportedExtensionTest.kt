package com.spartanlabs.testing.component.bottools.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.SupportedExtension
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
 * Component tests - [SupportedExtension] in isolation: the targets it applies to, its meta-annotations as
 * the JVM sees them, its lack of members and of an opt-in gate.
 */
class SupportedExtensionTest {

    private val marker: Class<SupportedExtension> = SupportedExtension::class.java

    @Test
    fun `applies to a class, a function, a property, a constructor and a type alias`() {
        val marked: MarkedName = "probe"
        val probe = MarkedProbe()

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
        assertNull(MarkedProbe::class.java.getAnnotation(marker))
    }

    @Test
    fun `declares no members`() {
        assertTrue(marker.declaredMethods.isEmpty())
    }

    @Test
    fun `has no opt-in gate`() {
        assertFalse("kotlin/RequiresOptIn" in classFileText(marker))
    }

    @Test
    fun `its JVM targets include types, methods and constructors`() {
        val target = assertNotNull(marker.getAnnotation(JvmTarget::class.java))
        val expected = setOf(ElementType.TYPE, ElementType.METHOD, ElementType.CONSTRUCTOR)

        assertTrue(target.value.toSet().containsAll(expected), target.value.toList().toString())
    }

    private companion object {
        // The class file's bytes as text, so its constant pool can be searched for names that reflection does not show.
        fun classFileText(type: Class<*>): String =
            assertNotNull(type.getResourceAsStream("${type.simpleName}.class"))
                .use { String(it.readBytes(), Charsets.ISO_8859_1) }
    }
}

@SupportedExtension
private typealias MarkedName = String

@SupportedExtension
private class MarkedProbe @SupportedExtension constructor() {
    @SupportedExtension
    val markedProperty: Int = 2

    @SupportedExtension
    fun marked(): Int = markedProperty - 1
}
