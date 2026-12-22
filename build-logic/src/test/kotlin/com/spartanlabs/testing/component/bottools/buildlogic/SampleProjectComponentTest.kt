package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject.FixturesOrder
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Component tests - [SampleProject.withTestFixtures] in isolation: where it puts `java-test-fixtures` in a build script for
 * each [FixturesOrder] and by default, in a single-module project and in one module of several, and its two failures, a
 * module with no build script and a script with no convention plugin line to anchor on. It writes no file and starts no
 * nested build.
 */
class SampleProjectComponentTest {

    // The `id(...)` lines of the script at path, in order.
    private fun pluginLines(project: SampleProject, path: String): List<String> =
        project.files.getValue(path).lines().filter { it.startsWith("    id(") }

    @Test
    fun `BEFORE_CONVENTION puts java-test-fixtures on the line before the convention plugin's`() {
        val project = SampleProject.publishedLibraryModules("sample", "a", "b").withTestFixtures("a", FixturesOrder.BEFORE_CONVENTION)

        assertEquals(listOf(FIXTURES_LINE, PUBLISHED_LINE), pluginLines(project, "a/build.gradle.kts"))
        assertEquals(listOf(PUBLISHED_LINE), pluginLines(project, "b/build.gradle.kts"), "the other module changed")
    }

    @Test
    fun `AFTER_CONVENTION, the default, puts java-test-fixtures on the line after the convention plugin's`() {
        val library = SampleProject.kotlinLibrary("sample")

        assertEquals(listOf(KOTLIN_LINE, FIXTURES_LINE), pluginLines(library.withTestFixtures(order = FixturesOrder.AFTER_CONVENTION), "build.gradle.kts"))
        assertEquals(listOf(KOTLIN_LINE, FIXTURES_LINE), pluginLines(library.withTestFixtures(), "build.gradle.kts"))
    }

    @Test
    fun `a module with no build script fails with NoSuchElementException naming the script`() {
        val failure = assertFailsWith<NoSuchElementException> { SampleProject.publishedLibraryModules("sample", "a").withTestFixtures("missing") }

        assertTrue("missing/build.gradle.kts" in failure.message.orEmpty(), "unexpected message: ${failure.message}")
    }

    @Test
    fun `a script with no plain convention plugin line fails with IllegalArgumentException naming the script`() {
        // The root script of a multi-module sample requests the plugin with `apply false`.
        val failure = assertFailsWith<IllegalArgumentException> { SampleProject.publishedLibraryModules("sample", "a").withTestFixtures() }

        assertTrue("'build.gradle.kts'" in failure.message.orEmpty(), "unexpected message: ${failure.message}")
    }

    private companion object {
        const val FIXTURES_LINE: String = "    id(\"java-test-fixtures\")"
        const val KOTLIN_LINE: String = "    id(\"bottools.kotlin-library\")"
        const val PUBLISHED_LINE: String = "    id(\"bottools.published-library\")"
    }
}
