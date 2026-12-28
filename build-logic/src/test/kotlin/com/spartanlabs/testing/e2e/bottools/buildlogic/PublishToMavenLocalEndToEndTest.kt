package com.spartanlabs.testing.e2e.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.bottools.buildlogic.JarClasses
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleMetadata
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import javax.xml.parsers.DocumentBuilderFactory
import org.w3c.dom.Element
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * End-to-end tests - a generated multi-module library, built like the repository with the convention
 * plugin from an included copy of build-logic's sources, publishes every module to a scratch Maven Local
 * (`-Dmaven.repo.local` inside the workspace) with no signing key:
 * - each of `lib-a` (with source and test fixtures) and `lib-b` (without) has its `.jar`, `-sources.jar`,
 *   `-javadoc.jar`, `.pom` and `.module`;
 * - the fixtures of `lib-a` are published in no file: no file name holds `test-fixtures`, no entry of its three jars
 *   names the fixture class, its `.module` holds no test-fixtures variant or capability, and its POM does not
 *   list `junit-jupiter-api`, the dependency the fixtures alone bring;
 * - `lib-a`'s POM carries the group and version of `gradle.properties` and its own artifact id, what
 *   `bottools.published-library` sets for every module (the inception year and the project's URL), and the
 *   name and description its own script sets;
 * - the `.module` of each asks for `kotlin-stdlib` at the version of the Kotlin plugin that built it, as a plain
 *   requirement.
 *
 * The publication runs at the shared snapshot version, and the harness removes every
 * `ORG_GRADLE_PROJECT_*` variable from the nested build's environment, so no key reaches it. The build
 * runs with [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PublishToMavenLocalEndToEndTest {

    //region setup
    private lateinit var workspace: ProjectWorkspace
    private lateinit var publishRun: BuildResult

    private fun build(vararg arguments: String): BuildResult =
        NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(LIBRARY)).run(*arguments)

    @BeforeAll
    fun runBuilds() {
        workspace = ProjectWorkspace.create("pml").getOrThrow()
        workspace.write(library()).getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()

        publishRun = build("publishToMavenLocal", "-Dmaven.repo.local=${workspace.resolve(SCRATCH_MAVEN_LOCAL)}")
    }

    @AfterAll
    fun closeWorkspace() {
        workspace.close()
    }
    //endregion

    //region cases
    // The names of the files in the scratch Maven Local's folder of module at the shared version.
    private fun publishedFiles(module: String): List<String> {
        val folder = workspace.resolve("$SCRATCH_MAVEN_LOCAL/io/github/spartanlaboratories/$module/$VERSION")
        if (!Files.isDirectory(folder)) return emptyList()
        return Files.list(folder).use { files -> files.asSequence().map { it.fileName.toString() }.toList() }
    }

    @Test
    fun `every module is published with its jar, sources jar, javadoc jar, POM and module metadata`() {
        assertTrue("BUILD SUCCESSFUL" in publishRun.output, publishRun.output)

        MODULES.forEach { module ->
            val files = publishedFiles(module)
            listOf(".jar", "-sources.jar", "-javadoc.jar", ".pom", ".module").forEach { suffix ->
                assertTrue("$module-$VERSION$suffix" in files, "$module has no $module-$VERSION$suffix: $files")
            }
        }
    }

    @Test
    fun `the fixtures of lib-a are published in no file`() {
        assertTrue("BUILD SUCCESSFUL" in publishRun.output, publishRun.output)
        val files = publishedFiles(FIXTURES_MODULE)
        listOf(".jar", "-sources.jar", "-javadoc.jar", ".pom", ".module").forEach { suffix ->
            assertTrue("$FIXTURES_MODULE-$VERSION$suffix" in files, "$FIXTURES_MODULE has no $FIXTURES_MODULE-$VERSION$suffix: $files")
        }
        assertTrue(files.none { "test-fixtures" in it }, "$FIXTURES_MODULE: $files")

        val folder = "$SCRATCH_MAVEN_LOCAL/io/github/spartanlaboratories/$FIXTURES_MODULE/$VERSION"
        val entries = listOf(".jar", "-sources.jar", "-javadoc.jar").associateWith { suffix ->
            JarClasses.entries(workspace.resolve("$folder/$FIXTURES_MODULE-$VERSION$suffix")).getOrThrow()
        }
        // The module's own class, so that a jar read as empty cannot pass for one without fixtures.
        assertTrue("sample/a/Greeter.class" in entries.getValue(".jar"), "${entries.getValue(".jar")}")
        entries.forEach { (suffix, names) ->
            // Dokka writes a class's page folder in kebab case.
            assertTrue(names.none { "FixtureGreeter" in it || "fixture-greeter" in it }, "$FIXTURES_MODULE$suffix: $names")
        }

        val metadata = ModuleMetadata.parse(workspace.resolve("$folder/$FIXTURES_MODULE-$VERSION.module")).getOrThrow()
        assertTrue(metadata.variants.none { it.name.startsWith("testFixtures") }, "${metadata.variants.map { it.name }}")
        val capabilities = metadata.variants.flatMap { it.capabilities }
        assertTrue(capabilities.none { it.split(':')[1].endsWith("-test-fixtures") }, "$capabilities")
        val pom = Files.readString(workspace.resolve("$folder/$FIXTURES_MODULE-$VERSION.pom"))
        assertFalse("junit-jupiter-api" in pom, pom)
    }

    @Test
    fun `every module's metadata asks for the standard library at the build's Kotlin version`() {
        assertTrue("BUILD SUCCESSFUL" in publishRun.output, publishRun.output)
        val kotlinVersion = publishRun.output.lines().single { it.startsWith(KOTLIN_VERSION_LINE) }.removePrefix(KOTLIN_VERSION_LINE)

        MODULES.forEach { module ->
            val metadata = Files.readString(workspace.resolve("$SCRATCH_MAVEN_LOCAL/io/github/spartanlaboratories/$module/$VERSION/$module-$VERSION.module"))
            // Each dependency on kotlin-stdlib with its version object, one for the API variant and one for the runtime one.
            val versions = Regex(/*language=RegExp*/ """"module": "kotlin-stdlib",\s*"version": \{([^}]*)\}""").findAll(metadata)
                .map { it.groupValues[1].trim() }.toList()

            assertEquals(List(2) { "\"requires\": \"$kotlinVersion\"" }, versions, "$module:\n$metadata")
        }
    }

    // The direct child element at [path] (tag names joined by '/') under [element], or null.
    private fun child(element: Element, path: String): Element? =
        path.split('/').fold(element as Element?) { parent, tag ->
            parent?.let { (0 until it.childNodes.length).map(it.childNodes::item).filterIsInstance<Element>().firstOrNull { node -> node.tagName == tag } }
        }

    private fun text(element: Element, path: String): String? = child(element, path)?.textContent?.trim()

    @Test
    fun `a module's POM carries its coordinates, the convention's values and its own name and description`() {
        assertTrue("BUILD SUCCESSFUL" in publishRun.output, publishRun.output)
        val pom = workspace.resolve("$SCRATCH_MAVEN_LOCAL/io/github/spartanlaboratories/$POM_MODULE/$VERSION/$POM_MODULE-$VERSION.pom")
        val project = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(pom.toFile()).documentElement

        assertEquals("io.github.spartanlaboratories", text(project, "groupId"))
        assertEquals(POM_MODULE, text(project, "artifactId"))
        assertEquals(VERSION, text(project, "version"))
        assertEquals(POM_NAME, text(project, "name"))
        assertEquals(POM_DESCRIPTION, text(project, "description"))
        assertEquals("2026", text(project, "inceptionYear"))
        assertEquals("https://github.com/SpartanLaboratories/KotlinBottools", text(project, "url"))
    }
    //endregion

    //region fixtures
    private companion object {
        const val LIBRARY: String = "library"
        val MODULES: List<String> = listOf("lib-a", "lib-b")

        // The library's version, written out: an independent oracle for the version of gradle.properties.
        const val VERSION: String = "1.0.0-SNAPSHOT"

        // Inside the workspace, beside the library.
        const val SCRATCH_MAVEN_LOCAL: String = "m2"

        // The module whose POM is read, and the name and description its script sets.
        const val POM_MODULE: String = "lib-a"
        const val POM_NAME: String = "Sample lib-a"
        const val POM_DESCRIPTION: String = "The sample library's module with source."

        // The module that also applies java-test-fixtures.
        const val FIXTURES_MODULE: String = "lib-a"

        //language=kotlin
        val POM_SCRIPT: String = "\n" + """
            spartanBuild {
                pom {
                    name = "$POM_NAME"
                    description = "$POM_DESCRIPTION"
                }
            }
            """.trimIndent() + "\n"

        // What the publishing build prints before the version of its Kotlin plugin, and the lines of a module's script that
        // print it: the import goes above the script and the statement below it.
        const val KOTLIN_VERSION_LINE: String = "Kotlin plugin: "
        const val KOTLIN_VERSION_IMPORT: String = "import org.jetbrains.kotlin.gradle.plugin.getKotlinPluginVersion\n\n"
        val KOTLIN_VERSION_SCRIPT: String = "\nprintln(\"$KOTLIN_VERSION_LINE\" + project.getKotlinPluginVersion())\n"

        fun library(): SampleProject =
            SampleProject.publishedLibraryModules(LIBRARY, *MODULES.toTypedArray())
                .withFile("settings.gradle.kts", LIBRARY_SETTINGS)
                .withFile("lib-a/src/main/kotlin/sample/a/Greeter.kt", GREETER)
                .let { sample ->
                    val script = "$POM_MODULE/build.gradle.kts"
                    sample.withFile(script, KOTLIN_VERSION_IMPORT + sample.files.getValue(script) + POM_SCRIPT + KOTLIN_VERSION_SCRIPT)
                }
                .withTestFixtures(FIXTURES_MODULE)
                .under(LIBRARY)

        //language=kotlin
        val LIBRARY_SETTINGS: String = """
            pluginManagement {
                includeBuild("../build-logic")
                repositories {
                    mavenCentral()
                    gradlePluginPortal()
                }
            }

            plugins {
                id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
            }

            dependencyResolutionManagement {
                repositories { mavenCentral() }
            }

            rootProject.name = "$LIBRARY"
            """.trimIndent() + "\n" + MODULES.joinToString("") { "include(\"$it\")\n" }

        //language=kotlin
        val GREETER: String = """
            package sample.a

            /** Greets by name. */
            public class Greeter {
                /** Returns the greeting for [name]. */
                public fun greet(name: String): String = "Hello, " + name
            }
            """.trimIndent() + "\n"
    }
    //endregion
}
