package com.spartanlabs.testing.gating.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.BuildLogicSource
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Gating tests - build-logic's own shape: the published-library plugin is the only convention plugin, applies
 * the framework's two plugins and states the Java floor and the test packages; the build is named
 * `bottools-build-logic`; and the published-library plugin skips the three test-fixtures variants and wires
 * the fixtures check. It reads build-logic's files and starts no build.
 */
class BuildLogicPluginsGatingTest {

    private val buildLogicDir: Path =
        Path.of(checkNotNull(System.getProperty(BuildLogicSource.SOURCE_PROPERTY)) { "${BuildLogicSource.SOURCE_PROPERTY} is not set" })

    private fun pluginFile(id: String): Path = buildLogicDir.resolve("src/main/kotlin/$id.gradle.kts")

    // The script's top-level block of that name, its `//` comment lines dropped: from its opening line to the first line that
    // is a closing brace alone.
    private fun publishedLibraryBlock(name: String): String =
        assertNotNull(Regex(/*language=RegExp*/ """(?ms)^${Regex.escape(name)} \{.*?^\}$""").find(publishedLibraryCode()), "no $name block").value

    @Test
    fun `the published-library plugin is the only convention plugin`() {
        val scripts = Files.list(buildLogicDir.resolve("src/main/kotlin")).use { files ->
            files.asSequence().map { it.fileName.toString() }.filter { it.endsWith(".gradle.kts") }.toList()
        }

        assertEquals(listOf("$PUBLISHED_LIBRARY.gradle.kts"), scripts)
    }

    @Test
    fun `the published-library plugin applies the framework's two plugins`() {
        val plugins = publishedLibraryBlock("plugins")

        FRAMEWORK_PLUGINS.forEach { id -> assertTrue("id(\"$id\")" in plugins, "no $id in:\n$plugins") }
    }

    @Test
    fun `the published-library plugin states the Java floor and the test packages`() {
        val settings = publishedLibraryBlock("spartanBuild").lines().map { it.trim() }

        assertTrue("javaFloor = 21" in settings, settings.joinToString("\n"))
        assertTrue("testSets { packageSuffix = \"bottools\" }" in settings, settings.joinToString("\n"))
    }

    @Test
    fun `the build is named bottools-build-logic`() {
        val settings = Files.readString(buildLogicDir.resolve("settings.gradle.kts"))

        assertTrue(Regex(/*language=RegExp*/ """(?m)^rootProject\.name = "bottools-build-logic"""").containsMatchIn(settings), settings)
    }

    // The script with its `//` comment lines dropped, so a name in a comment does not count as code.
    private fun publishedLibraryCode(): String =
        Files.readString(pluginFile(PUBLISHED_LIBRARY)).replace("\r", "").lines().filterNot { it.trimStart().startsWith("//") }.joinToString("\n")

    @Test
    fun `the published-library plugin skips the three test-fixtures variants by name`() {
        val code = publishedLibraryCode()

        listOf(
            "plugins.withId(\"java-test-fixtures\")",
            "\"testFixturesApiElements\"",
            "\"testFixturesRuntimeElements\"",
            "\"testFixturesSourcesElements\"",
            "configurations.findByName",
            "withVariantsFromConfiguration",
        ).forEach { expected -> assertTrue(expected in code, "the script does not hold $expected") }
        // Each configuration found by name is handed to a lambda that skips its variants. `\1` repeats the lambda parameter's
        // name, so what is skipped is the configuration that was looked up.
        val skip = Regex(/*language=RegExp*/ """configurations\.findByName\(\w+\)\s*}\s*\.onEach \{ (\w+) -> \w+\.withVariantsFromConfiguration\(\1\) \{\s*skip\(\)\s*}\s*}""")
        assertTrue(skip.containsMatchIn(code), "skip() is not called on the variants looked up by name")
        val configure = code.indexOf("configure(KotlinJvm(")
        assertTrue(configure >= 0, "the script does not configure KotlinJvm")
        assertTrue(code.indexOf("plugins.withId(\"java-test-fixtures\")") > configure, "the skip is registered before configure(KotlinJvm(...))")
    }

    @Test
    fun `the published-library plugin registers the fixtures check, joins it to check and runs it before every publication`() {
        val code = publishedLibraryCode()

        assertTrue("BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)" in code, "the script does not register the fixtures check")
        // The block that configures every publishing task: up to its first closing brace, since it nests none.
        val hook = assertNotNull(
            Regex(/*language=RegExp*/ """tasks\.withType<AbstractPublishToMaven>\(\)\.configureEach \{[^}]*\}""").find(code),
            "no publication hook",
        ).value
        assertTrue("verifyNoPublishedTestFixtures" in hook, hook)
        // The block that configures `check`: up to the first closing brace at the start of a line.
        val check = assertNotNull(Regex(/*language=RegExp*/ """(?s)tasks\.named\("check"\) \{.*?\n\}""").find(code), "no check wiring").value
        assertTrue("verifyNoPublishedTestFixtures" in check, check)
    }

    private companion object {
        const val PUBLISHED_LIBRARY: String = "bottools.published-library"

        // The build framework's plugins for a Kotlin/JVM library and for its publication.
        val FRAMEWORK_PLUGINS: List<String> =
            listOf("io.github.spartanlaboratories.build.jvm-library", "io.github.spartanlaboratories.build.publishing")
    }
}
