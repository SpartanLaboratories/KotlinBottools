package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import LoggingBackendScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Component tests - [LoggingBackendScan] in isolation, on jars and class directories that the test
 * writes itself: the content check (the slf4j 2 provider file and the slf4j 1 binder class, also in
 * multi-release entries and in a directory, what only looks like a backend, unreadable input), the
 * check by module coordinates (the barred list, the modules that are never barred, the version
 * part) and the finding lines of the two together. It starts no Gradle build. A jar here holds
 * only entry names: the scan reads no entry's content.
 */
class LoggingBackendScanComponentTest {

    @TempDir
    lateinit var dir: File

    private val slf4j2Provider = "META-INF/services/org.slf4j.spi.SLF4JServiceProvider"
    private val slf4j1Binder = "org/slf4j/impl/StaticLoggerBinder.class"

    private val barredModules = listOf(
        "ch.qos.logback:logback-classic",
        "ch.qos.logback:logback-core",
        "org.slf4j:slf4j-simple",
        "org.slf4j:slf4j-jdk14",
        "org.slf4j:slf4j-reload4j",
        "org.slf4j:slf4j-log4j12",
        "org.slf4j:slf4j-nop",
        "org.slf4j:slf4j-jcl",
        "org.apache.logging.log4j:log4j-slf4j-impl",
        "org.apache.logging.log4j:log4j-slf4j2-impl",
        "org.apache.logging.log4j:log4j-core",
        "ch.qos.reload4j:reload4j",
        "log4j:log4j",
        "org.tinylog:slf4j-tinylog",
        "org.tinylog:tinylog-impl",
        "org.jboss.slf4j:slf4j-jboss-logmanager",
    )

    private val allowedModules = listOf(
        "org.slf4j:slf4j-api",
        "org.slf4j:jul-to-slf4j",
        "org.slf4j:jcl-over-slf4j",
        "org.slf4j:log4j-over-slf4j",
        "org.apache.logging.log4j:log4j-to-slf4j",
        "org.apache.logging.log4j:log4j-api",
        "io.github.oshai:kotlin-logging-jvm",
    )

    private fun jar(name: String, vararg entryNames: String): File =
        File(dir, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entryNames.forEach { entryName ->
                    zip.putNextEntry(ZipEntry(entryName))
                    zip.write(byteArrayOf(0))
                    zip.closeEntry()
                }
            }
        }

    private fun classDirectory(name: String, vararg entryNames: String): File =
        File(dir, name).also { root ->
            entryNames.forEach { entryName ->
                File(root, entryName).apply { parentFile.mkdirs() }.writeBytes(byteArrayOf(0))
            }
        }

    //region content
    @Test
    fun `a jar with the slf4j 2 provider file is found`() {
        val entries = LoggingBackendScan.providerEntries(jar("backend.jar", slf4j2Provider, "b/Backend.class"))

        assertEquals(Result.success(listOf(slf4j2Provider)), entries)
    }

    @Test
    fun `a jar with the slf4j 1 binder class is found`() {
        val entries = LoggingBackendScan.providerEntries(jar("binding.jar", slf4j1Binder, "b/Backend.class"))

        assertEquals(Result.success(listOf(slf4j1Binder)), entries)
    }

    @Test
    fun `both are found under META-INF versions, with their full entry names`() {
        val entries = LoggingBackendScan.providerEntries(
            jar("multi.jar", "META-INF/versions/9/$slf4j2Provider", "META-INF/versions/9/$slf4j1Binder", "b/Backend.class"),
        )

        assertEquals(
            Result.success(listOf("META-INF/versions/9/$slf4j2Provider", "META-INF/versions/9/$slf4j1Binder")),
            entries,
        )
    }

    @Test
    fun `both are found in a class directory`() {
        val entries = LoggingBackendScan.providerEntries(classDirectory("classes", slf4j2Provider, slf4j1Binder, "b/Backend.class"))

        assertEquals(Result.success(listOf(slf4j2Provider, slf4j1Binder)), entries)
    }

    @Test
    fun `jars that only look like a backend are clean`() {
        // slf4j-api holds the provider interface's class, not a provider file.
        val slf4jApi = jar("slf4j-api.jar", "org/slf4j/Logger.class", "org/slf4j/spi/SLF4JServiceProvider.class")
        val bridge = jar("jul-to-slf4j.jar", "org/slf4j/bridge/SLF4JBridgeHandler.class")
        // log4j-to-slf4j holds log4j's own provider file, which routes log4j to slf4j.
        val log4jToSlf4j = jar("log4j-to-slf4j.jar", "META-INF/services/org.apache.logging.log4j.spi.Provider", "org/apache/logging/slf4j/SLF4JProvider.class")
        val kotlinLogging = jar("kotlin-logging-jvm.jar", "io/github/oshai/kotlinlogging/KLogger.class")

        listOf(slf4jApi, bridge, log4jToSlf4j, kotlinLogging).forEach { file ->
            assertEquals(Result.success(emptyList()), LoggingBackendScan.providerEntries(file), "unexpected entries in ${file.name}")
        }
    }

    @Test
    fun `a file that does not exist and a file that is not a zip are failures`() {
        val notAZip = File(dir, "plain.jar").apply { writeText("plain text") }

        assertTrue(LoggingBackendScan.providerEntries(File(dir, "missing.jar")).isFailure)
        assertTrue(LoggingBackendScan.providerEntries(notAZip).isFailure)
    }
    //endregion

    //region module coordinates
    @Test
    fun `the barred list is the sixteen modules`() {
        // The expected list has no duplicates, so equality with it as a set pins all sixteen.
        assertEquals(barredModules.size, barredModules.toSet().size)

        assertEquals(barredModules.toSet(), LoggingBackendScan.DEFAULT_BARRED_MODULES)
    }

    @Test
    fun `every barred module is found by its coordinates`() {
        barredModules.forEach { module ->
            assertEquals(module, LoggingBackendScan.barredBy("$module:1.0.0", LoggingBackendScan.DEFAULT_BARRED_MODULES))
        }
    }

    @Test
    fun `the api, the bridges and kotlin-logging are not barred`() {
        allowedModules.forEach { module ->
            assertNull(LoggingBackendScan.barredBy("$module:1.0.0", LoggingBackendScan.DEFAULT_BARRED_MODULES), "$module is barred")
        }
    }

    @Test
    fun `the version part is ignored and a longer module name does not match`() {
        val barred = setOf("org.slf4j:slf4j-simple")

        assertEquals("org.slf4j:slf4j-simple", LoggingBackendScan.barredBy("org.slf4j:slf4j-simple:2.0.19", barred))
        assertEquals("org.slf4j:slf4j-simple", LoggingBackendScan.barredBy("org.slf4j:slf4j-simple:1.7.36", barred))
        assertNull(LoggingBackendScan.barredBy("org.slf4j:slf4j-simple-extras:2.0.19", barred))
    }

    @Test
    fun `coordinates without a group and a module name are not barred`() {
        assertNull(LoggingBackendScan.barredBy("logback-classic", LoggingBackendScan.DEFAULT_BARRED_MODULES))
        assertNull(LoggingBackendScan.barredBy("", LoggingBackendScan.DEFAULT_BARRED_MODULES))
    }
    //endregion

    //region finding lines
    @Test
    fun `a barred provider jar gives one line for each rule, with its file name and coordinates`() {
        val findings = LoggingBackendScan.scan(
            jar("logback-classic-1.6.7.jar", slf4j2Provider, "ch/qos/logback/classic/Logger.class"),
            "ch.qos.logback:logback-classic:1.6.7",
            LoggingBackendScan.DEFAULT_BARRED_MODULES,
        )

        assertEquals(
            Result.success(
                listOf(
                    "logback-classic-1.6.7.jar (ch.qos.logback:logback-classic:1.6.7): holds $slf4j2Provider",
                    "logback-classic-1.6.7.jar (ch.qos.logback:logback-classic:1.6.7): is the barred module ch.qos.logback:logback-classic",
                ),
            ),
            findings,
        )
    }

    @Test
    fun `a file without coordinates says no module coordinates`() {
        val findings = LoggingBackendScan.scan(jar("binding.jar", slf4j1Binder), null, LoggingBackendScan.DEFAULT_BARRED_MODULES)

        assertEquals(Result.success(listOf("binding.jar (no module coordinates): holds $slf4j1Binder")), findings)
    }

    @Test
    fun `a barred module with a clean jar is a finding`() {
        val findings = LoggingBackendScan.scan(
            jar("logback-core-1.6.7.jar", "ch/qos/logback/core/Appender.class"),
            "ch.qos.logback:logback-core:1.6.7",
            LoggingBackendScan.DEFAULT_BARRED_MODULES,
        )

        assertEquals(
            Result.success(listOf("logback-core-1.6.7.jar (ch.qos.logback:logback-core:1.6.7): is the barred module ch.qos.logback:logback-core")),
            findings,
        )
    }

    @Test
    fun `a clean jar of a module that is not barred gives no finding`() {
        val findings = LoggingBackendScan.scan(
            jar("slf4j-api-2.0.19.jar", "org/slf4j/Logger.class"),
            "org.slf4j:slf4j-api:2.0.19",
            LoggingBackendScan.DEFAULT_BARRED_MODULES,
        )

        assertEquals(Result.success(emptyList()), findings)
    }

    @Test
    fun `an unreadable file is a failure`() {
        val notAZip = File(dir, "plain.jar").apply { writeText("plain text") }

        assertTrue(LoggingBackendScan.scan(notAZip, "com.example:plain:1.0.0", LoggingBackendScan.DEFAULT_BARRED_MODULES).isFailure)
    }
    //endregion
}
