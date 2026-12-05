package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test
//endregion

/**
 * Component tests - [NestedBuild.scrubbedEnvironment] in isolation, on environments the test
 * writes itself: a variable that sets a Gradle project property is removed whatever the case of its
 * prefix, and every other variable is kept. It starts no nested build and reads no variable of the
 * process.
 */
class NestedBuildEnvironmentComponentTest {

    @Test
    fun `a variable that sets a Gradle project property is removed`() {
        val scrubbed = NestedBuild.scrubbedEnvironment(mapOf("ORG_GRADLE_PROJECT_signingInMemoryKey" to "a key", "PATH" to "/bin"))

        assertEquals(mapOf("PATH" to "/bin"), scrubbed)
    }

    @Test
    fun `the prefix is matched whatever its case`() {
        val scrubbed = NestedBuild.scrubbedEnvironment(
            mapOf("org_gradle_project_signingInMemoryKey" to "a key", "Org_Gradle_Project_other" to "a value", "PATH" to "/bin"),
        )

        assertEquals(mapOf("PATH" to "/bin"), scrubbed)
    }

    @Test
    fun `every other variable is kept, also one that only holds the prefix further in`() {
        val environment = mapOf(
            "PATH" to "/bin",
            "JAVA_HOME" to "/jdk",
            "GRADLE_OPTS" to "-Xmx1g",
            "MY_ORG_GRADLE_PROJECT_NOTE" to "kept: the prefix is not at the start",
        )

        assertEquals(environment, NestedBuild.scrubbedEnvironment(environment))
    }
}
