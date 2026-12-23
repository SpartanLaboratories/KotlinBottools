package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.JarClasses
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
import com.spartanlabs.testing.support.bottools.buildlogic.TestReports
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Integration tests - TestKit checks of `bottools.kotlin-library`, the convention plugin every module
 * applies. A generated single-module library that applies only that plugin must:
 * - refuse a declaration without a visibility modifier (explicit API mode);
 * - compile to Java 21 bytecode (class-file major 65) at Kotlin language and API version 2.5, with the
 *   Kotlin Gradle plugin 2.5.0-RC and its standard library, writing Kotlin 2.5 metadata;
 * - run the two detekt tasks that resolve types as part of `check`, and skip compilation and analysis
 *   of a module with no main source;
 * - run a JUnit 5 test through a test set's task;
 * - have logback on the test compile and test runtime classpaths, and not on the runtime classpath.
 *
 * Three generated projects are built: the library, the library with a declaration that lacks a
 * visibility modifier, and the library with no main source. Nothing is published, and neither `check`
 * nor a detekt task runs on source.
 *
 * Every build runs with [NestedBuild.run], so that each test fails on its own assertion, and not all
 * of them in the set-up, while the plugin or a part of it is missing.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class KotlinLibraryConventionIntegrationTest {

    //region setup
    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var library: ProjectWorkspace
    private lateinit var jarResult: BuildResult
    private lateinit var componentTestResult: BuildResult
    private lateinit var checkDryRun: BuildResult
    private lateinit var printResult: BuildResult
    private lateinit var runtimeClasspath: BuildResult
    private lateinit var testCompileClasspath: BuildResult
    private lateinit var testRuntimeClasspath: BuildResult
    private lateinit var noVisibilityResult: BuildResult
    private lateinit var noSourceResult: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    @BeforeAll
    fun runBuilds() {
        val sample = SampleProject.kotlinLibrary("sample")

        library = workspace("klc", sample.withFile("build.gradle.kts", sample.files.getValue("build.gradle.kts") + PRINT_KOTLIN_BUILD))
        NestedBuild(library).also { build ->
            jarResult = build.run("jar")
            componentTestResult = build.run("componentTest")
            checkDryRun = build.run("check", "--dry-run")
            // The printing task reads the compile task at execution, which the configuration cache does not allow.
            printResult = build.run("printKotlinBuild", "--no-configuration-cache")
            runtimeClasspath = build.run("dependencies", "--configuration", "runtimeClasspath")
            testCompileClasspath = build.run("dependencies", "--configuration", "testCompileClasspath")
            testRuntimeClasspath = build.run("dependencies", "--configuration", "testRuntimeClasspath")
        }

        noVisibilityResult = NestedBuild(
            workspace(
                "klv",
                sample.withFile(
                    SampleProject.GREETER_PATH,
                    //language=kotlin
                    """
                    package sample

                    /** Greets by name. */
                    class Greeter {
                        /** Returns the greeting for [name]. */
                        fun greet(name: String): String = "Hello, " + name
                    }
                    """.trimIndent() + "\n",
                ),
            ),
        ).run("compileKotlin")

        noSourceResult = NestedBuild(
            workspace("kln", sample.withoutFile(SampleProject.GREETER_PATH).withoutFile(SampleProject.COMPONENT_TEST_PATH)),
        ).run("compileKotlin", "detektMain")
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }
    //endregion

    //region cases
    @Test
    fun `a declaration without a visibility modifier fails the compilation`() {
        assertEquals(TaskOutcome.FAILED, noVisibilityResult.task(":compileKotlin")?.outcome, noVisibilityResult.output)
        assertTrue("Visibility must be specified in explicit API mode" in noVisibilityResult.output, noVisibilityResult.output)
    }

    @Test
    fun `the compiled class is Java 21 bytecode`() {
        assertEquals(TaskOutcome.SUCCESS, jarResult.task(":jar")?.outcome, jarResult.output)
        assertEquals(mapOf("sample/Greeter.class" to 65), JarClasses.majors(library.resolve("build/libs/sample-1.0.0.jar")).getOrThrow())
    }

    @Test
    fun `check runs the detekt tasks of the main and the test source`() {
        val tasks = checkDryRun.output.lineSequence().map { it.substringBefore(' ') }.toSet()

        assertTrue(":detektMain" in tasks, checkDryRun.output)
        assertTrue(":detektTest" in tasks, checkDryRun.output)
    }

    @Test
    fun `a module with no main source skips its compilation and its analysis`() {
        assertEquals(TaskOutcome.NO_SOURCE, noSourceResult.task(":compileKotlin")?.outcome, noSourceResult.output)
        assertEquals(TaskOutcome.NO_SOURCE, noSourceResult.task(":detektMain")?.outcome, noSourceResult.output)
    }

    @Test
    fun `a test set's task runs the module's JUnit 5 test`() {
        assertEquals(TaskOutcome.SUCCESS, componentTestResult.task(":componentTest")?.outcome, componentTestResult.output)
        assertEquals(setOf(SampleProject.COMPONENT_TEST_CLASS), TestReports.resultClasses(library, "componentTest"))
    }

    @Test
    fun `logback is on the test compile and test runtime classpaths and not on the runtime classpath`() {
        assertEquals(TaskOutcome.SUCCESS, testCompileClasspath.task(":dependencies")?.outcome, testCompileClasspath.output)
        assertTrue("ch.qos.logback:logback-classic:${BotToolsBuild.LOGBACK_VERSION}" in testCompileClasspath.output, testCompileClasspath.output)

        assertEquals(TaskOutcome.SUCCESS, testRuntimeClasspath.task(":dependencies")?.outcome, testRuntimeClasspath.output)
        assertTrue("ch.qos.logback:logback-classic:${BotToolsBuild.LOGBACK_VERSION}" in testRuntimeClasspath.output, testRuntimeClasspath.output)

        // The standard library shows that the report lists the runtime classpath, so the absence of logback means
        // something.
        assertEquals(TaskOutcome.SUCCESS, runtimeClasspath.task(":dependencies")?.outcome, runtimeClasspath.output)
        assertTrue("org.jetbrains.kotlin:kotlin-stdlib:$KOTLIN_VERSION" in runtimeClasspath.output, runtimeClasspath.output)
        assertFalse("logback" in runtimeClasspath.output, runtimeClasspath.output)
    }

    @Test
    fun `the compilation runs at language version 2_5 and API version 2_5`() {
        assertEquals(TaskOutcome.SUCCESS, printResult.task(":printKotlinBuild")?.outcome, printResult.output)
        val lines = printResult.output.lines()

        assertTrue("${LANGUAGE_VERSION_LINE}2.5" in lines, printResult.output)
        assertTrue("${API_VERSION_LINE}2.5" in lines, printResult.output)
    }

    @Test
    fun `a compiled class carries Kotlin 2_5 metadata`() {
        assertEquals(TaskOutcome.SUCCESS, componentTestResult.task(":componentTest")?.outcome, componentTestResult.output)
        val report = library.resolve("build/test-results/componentTest/TEST-${SampleProject.COMPONENT_TEST_CLASS}.xml")

        // The generated module's own test asserts the version; its name in the report shows that it ran.
        assertTrue(Files.isRegularFile(report), "no report $report")
        assertTrue(/*language=XML*/ """testcase name="${SampleProject.METADATA_VERSION_TEST}()"""" in Files.readString(report), Files.readString(report))
    }

    @Test
    fun `the generated build runs the Kotlin Gradle plugin of the build's Kotlin version`() {
        assertEquals(TaskOutcome.SUCCESS, printResult.task(":printKotlinBuild")?.outcome, printResult.output)

        assertTrue("$KOTLIN_PLUGIN_LINE$KOTLIN_VERSION" in printResult.output.lines(), printResult.output)
    }
    //endregion

    //region fixtures
    private companion object {
        // The Kotlin version of the build: the Kotlin Gradle plugin's and the standard library's.
        const val KOTLIN_VERSION: String = "2.5.0-RC"

        const val LANGUAGE_VERSION_LINE: String = "bottools-language-version="
        const val API_VERSION_LINE: String = "bottools-api-version="
        const val KOTLIN_PLUGIN_LINE: String = "bottools-kotlin-plugin="

        // Prints what the plugin configured: the language and API version of compileKotlin and the
        // version of the Kotlin Gradle plugin applied to the project.
        //language=kotlin
        val PRINT_KOTLIN_BUILD: String = "\n" + """
            tasks.register("printKotlinBuild") {
                doLast {
                    val options = tasks.named<org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile>("compileKotlin").get().compilerOptions
                    println("$LANGUAGE_VERSION_LINE" + options.languageVersion.get().version)
                    println("$API_VERSION_LINE" + options.apiVersion.get().version)
                    println("$KOTLIN_PLUGIN_LINE" + plugins.withType(org.jetbrains.kotlin.gradle.plugin.KotlinBasePlugin::class.java).first().pluginVersion)
                }
            }
            """.trimIndent() + "\n"
    }
    //endregion
}
