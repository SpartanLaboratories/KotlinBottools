package com.spartanlabs.testing.gating.bottools.buildlogic

import com.spartanlabs.testing.support.bottools.buildlogic.BuildLogicSource
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import java.nio.file.Files
import java.nio.file.Path

/**
 * Gating tests - build-logic's own shape: both convention plugins exist as files, the published-library
 * plugin applies the Kotlin library plugin, and the build is named `bottools-build-logic`. It reads
 * build-logic's files and starts no build.
 */
class BuildLogicPluginsGatingTest {

    private val buildLogicDir: Path =
        Path.of(checkNotNull(System.getProperty(BuildLogicSource.SOURCE_PROPERTY)) { "${BuildLogicSource.SOURCE_PROPERTY} is not set" })

    private fun pluginFile(id: String): Path = buildLogicDir.resolve("src/main/kotlin/$id.gradle.kts")

    @Test
    fun `both convention plugins exist as files`() {
        listOf(KOTLIN_LIBRARY, PUBLISHED_LIBRARY).forEach { id ->
            assertTrue(Files.isRegularFile(pluginFile(id)), "no ${pluginFile(id)}")
        }
    }

    @Test
    fun `the published-library plugin applies the Kotlin library plugin`() {
        val script = Files.readString(pluginFile(PUBLISHED_LIBRARY)).replace("\r", "")
        val plugins = assertNotNull(Regex("""(?ms)^plugins \{.*?^\}$""").find(script), "no plugins block").value

        assertTrue("id(\"$KOTLIN_LIBRARY\")" in plugins, plugins)
    }

    @Test
    fun `the build is named bottools-build-logic`() {
        val settings = Files.readString(buildLogicDir.resolve("settings.gradle.kts"))

        assertTrue(Regex("""(?m)^rootProject\.name = "bottools-build-logic"""").containsMatchIn(settings), settings)
    }

    private companion object {
        const val KOTLIN_LIBRARY: String = "bottools.kotlin-library"
        const val PUBLISHED_LIBRARY: String = "bottools.published-library"
    }
}
