package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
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
 * Integration tests - TestKit checks of the umbrella's two jar guards, `VerifyUmbrellaSourcesJar` and
 * `VerifyUmbrellaJavadocJar`, in a generated umbrella over two modules with source and one without. The
 * umbrella is set up as the repository's is: its sources jar folds in each module's sources jar, and its
 * javadoc jar is the Dokka publication over the modules, with its own source sets suppressed. Each guard
 * takes its expectation from the modules' real source files. In it:
 * - both guards pass, each writing its report, and count only the Kotlin files: the module without
 *   source holds a `README.txt` in its `src/main/kotlin`, which neither guard takes as source;
 * - with one module's source file left out of the umbrella's sources jar, the sources guard fails,
 *   naming the module and the file, and writes no report;
 * - with one module's pages left out of the umbrella's javadoc jar, the javadoc guard fails, naming the
 *   module and its missing index page, and writes no report.
 *
 * The umbrella's script registers the guards here, as the repository's umbrella does; nothing in the
 * convention plugins registers them. Every build runs with [NestedBuild.run], so that each test fails on
 * its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class UmbrellaJarsIntegrationTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()

    private lateinit var complete: ProjectWorkspace
    private lateinit var completeRun: BuildResult
    private lateinit var missing: ProjectWorkspace
    private lateinit var missingRun: BuildResult
    private lateinit var undocumented: ProjectWorkspace
    private lateinit var undocumentedRun: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    private fun umbrellaBuild(sourcesJarExtra: String, javadocJarExtra: String = ""): SampleProject =
        SampleProject.publishedLibraryModules("sample", *MODULES.toTypedArray(), UMBRELLA)
            .withFile("alpha/src/main/kotlin/$ALPHA_PATH", documentedClass("alpha", "Alpha"))
            .withFile("beta/src/main/kotlin/$BETA_PATH", documentedClass("beta", "Beta"))
            .withFile("$UMBRELLA/build.gradle.kts", umbrellaScript(sourcesJarExtra, javadocJarExtra))

    @BeforeAll
    fun runGuards() {
        // A file that is not Kotlin in the module without source: the guards' **/*.kt filter leaves it out.
        complete = workspace("ujc", umbrellaBuild(sourcesJarExtra = "").withFile("empty/src/main/kotlin/README.txt", "Not a source file.\n"))
        completeRun = NestedBuild(complete).run(":$UMBRELLA:$SOURCES_GUARD", ":$UMBRELLA:$JAVADOC_GUARD")

        missing = workspace("ujm", umbrellaBuild(sourcesJarExtra = "    exclude(\"$BETA_PATH\")\n"))
        missingRun = NestedBuild(missing).run(":$UMBRELLA:$SOURCES_GUARD")

        undocumented = workspace("uju", umbrellaBuild(sourcesJarExtra = "", javadocJarExtra = "    exclude(\"beta/**\")\n"))
        undocumentedRun = NestedBuild(undocumented).run(":$UMBRELLA:$JAVADOC_GUARD")
    }

    @AfterAll
    fun closeWorkspaces() {
        workspaces.forEach { it.close() }
    }

    private fun report(workspace: ProjectWorkspace, guard: String) = workspace.resolve("$UMBRELLA/build/reports/umbrella-jars/$guard.txt")

    @Test
    fun `the sources guard passes when every module's source file is folded in`() {
        assertEquals(TaskOutcome.SUCCESS, completeRun.task(":$UMBRELLA:$SOURCES_GUARD")?.outcome, completeRun.output)
        assertEquals(
            "sources jar: 2 source file(s) of 2 module(s) present\n",
            Files.readString(report(complete, SOURCES_GUARD)),
        )
    }

    @Test
    fun `the javadoc guard passes when the pages of every module with source are in the jar`() {
        assertEquals(TaskOutcome.SUCCESS, completeRun.task(":$UMBRELLA:$JAVADOC_GUARD")?.outcome, completeRun.output)
        assertEquals("javadoc jar: the pages of 2 module(s) present\n", Files.readString(report(complete, JAVADOC_GUARD)))
    }

    @Test
    fun `the sources guard fails when a module's source file is left out of the sources jar`() {
        assertEquals(TaskOutcome.FAILED, missingRun.task(":$UMBRELLA:$SOURCES_GUARD")?.outcome, missingRun.output)
        assertTrue("beta: $BETA_PATH is not in the sources jar" in missingRun.output, missingRun.output)
        assertFalse(Files.exists(report(missing, SOURCES_GUARD)), "a report was written by a failing guard")
    }

    @Test
    fun `the javadoc guard fails when a module's pages are left out of the javadoc jar`() {
        assertEquals(TaskOutcome.FAILED, undocumentedRun.task(":$UMBRELLA:$JAVADOC_GUARD")?.outcome, undocumentedRun.output)
        assertTrue("beta: beta/index.html is not in the javadoc jar" in undocumentedRun.output, undocumentedRun.output)
        assertFalse(Files.exists(report(undocumented, JAVADOC_GUARD)), "a report was written by a failing guard")
    }

    private companion object {
        const val UMBRELLA: String = "umbrella"
        const val SOURCES_GUARD: String = "verifyUmbrellaSourcesJar"
        const val JAVADOC_GUARD: String = "verifyUmbrellaJavadocJar"

        // Two modules with source and one without, as the repository has both.
        val MODULES: List<String> = listOf("alpha", "beta", "empty")

        // Paths relative to a module's src/main/kotlin, which are also the paths in the sources jars.
        const val ALPHA_PATH: String = "sample/alpha/Alpha.kt"
        const val BETA_PATH: String = "sample/beta/Beta.kt"

        fun documentedClass(module: String, name: String): String =
            //language=kotlin
            """
            package sample.$module

            /** The $module module's class. */
            public class $name {
                /** Returns this module's name. */
                public fun module(): String = "$module"
            }
            """.trimIndent() + "\n"

        // The repository's umbrella script, cut to its jars: the folded sources jar, the Dokka aggregate as
        // the javadoc jar, and the two guards in check. The guards read each module's src/main/kotlin.
        // Each extra is spliced into its jar task's configuration, to leave something out of that jar.
        fun umbrellaScript(sourcesJarExtra: String, javadocJarExtra: String): String =
            //language=kotlin
            """
            plugins {
                id("bottools.published-library")
            }

            val folded = listOf(${MODULES.joinToString { "\"$it\"" }})
            val reexportedModuleSources: Configuration = configurations.create("reexportedModuleSources") {
                isCanBeConsumed = false
                isCanBeResolved = true
                isTransitive = false
            }
            dependencies {
                folded.forEach { m ->
                    api(project(":${'$'}m"))
                    reexportedModuleSources(project(path = ":${'$'}m", configuration = "sourcesElements"))
                    dokka(project(":${'$'}m"))
                }
            }
            dokka { dokkaSourceSets.configureEach { suppress.set(true) } }

            tasks.named<Jar>("sourcesJar") {
                dependsOn(reexportedModuleSources)
                from(provider { reexportedModuleSources.files.map(::zipTree) })
                exclude("META-INF/**")
                duplicatesStrategy = DuplicatesStrategy.EXCLUDE
            $sourcesJarExtra}
            tasks.named<org.gradle.jvm.tasks.Jar>("dokkaJavadocJar") {
            $javadocJarExtra}

            val root = isolated.rootProject.projectDirectory
            val moduleSourceFiles = files(folded.map { root.dir("${'$'}it/src/main/kotlin") }).asFileTree.matching { include("**/*.kt") }

            val verifyUmbrellaSourcesJar = tasks.register<VerifyUmbrellaSourcesJar>("$SOURCES_GUARD") {
                archive.set(tasks.named<Jar>("sourcesJar").flatMap { it.archiveFile })
                modules.set(folded)
                rootDirectory.set(root)
                sourceFiles.from(moduleSourceFiles)
                report.set(layout.buildDirectory.file("reports/umbrella-jars/$SOURCES_GUARD.txt"))
            }
            val verifyUmbrellaJavadocJar = tasks.register<VerifyUmbrellaJavadocJar>("$JAVADOC_GUARD") {
                archive.set(tasks.named<org.gradle.jvm.tasks.Jar>("dokkaJavadocJar").flatMap { it.archiveFile })
                modules.set(folded)
                rootDirectory.set(root)
                sourceFiles.from(moduleSourceFiles)
                report.set(layout.buildDirectory.file("reports/umbrella-jars/$JAVADOC_GUARD.txt"))
            }
            tasks.named("check") { dependsOn(verifyUmbrellaSourcesJar, verifyUmbrellaJavadocJar) }
            """.trimIndent() + "\n"
    }
}
