package com.spartanlabs.testing.component.bottools.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.testing.support.bottools.annotation.classFileText
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.annotation.Retention as JvmRetention
import java.lang.annotation.RetentionPolicy
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [BotToolsDsl] in isolation: that it is a DSL marker, which neither the compiler nor the API dump
 * notices when it goes, and its binary retention, by which a marked type's class file names it.
 */
class BotToolsDslTest {

    private val marker: Class<out Annotation> = BotToolsDsl::class.java

    @Test
    fun `is a DSL marker`() {
        // DslMarker has binary retention, so it is read from the class file, not by reflection.
        assertTrue("kotlin/DslMarker" in classFileText(marker), "no DslMarker in the class file")
    }

    @Test
    fun `has binary retention`() {
        val retention = assertNotNull(marker.getAnnotation(JvmRetention::class.java))

        assertEquals(RetentionPolicy.CLASS, retention.value)
    }
}
