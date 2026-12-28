package com.spartanlabs.testing.e2e.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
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
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * End-to-end tests - what a consumer meets when it takes a pinned library from a repository. One
 * workspace holds:
 * - `build-logic/`, a copy of this build's sources, which the library includes through `pluginManagement`;
 * - `library/`, which publishes `lib-a`, `lib-b` and an umbrella that strictly pins both, at the shared
 *   version `1.0.0-SNAPSHOT`, to the folder repository `repo/`;
 * - `second/`, a plain build (`java-library` and `maven-publish`) that publishes `lib-a` at `2.0.0` to the
 *   same folder. The library's `gradle.properties` gives every module one version, so the second version
 *   comes from a build of its own;
 * - five consumers, plain `java-library` builds that read the folder and Maven Central.
 *
 * The umbrella alone resolves with its pinned modules; a plain request for `lib-a` at `2.0.0` beside it
 * fails, naming the strict constraint; a lower request is raised to the pin; and the consumer's own
 * `strictly`, or a forced version, overrides the pin. For a Maven consumer, the umbrella's POM manages each
 * pinned module at the shared version and holds no `strictly`. Every build runs with [NestedBuild.run], so that
 * each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class StrictPinConsumerEndToEndTest {

    //region setup
    private lateinit var workspace: ProjectWorkspace
    private lateinit var libraryPublish: BuildResult
    private lateinit var secondPublish: BuildResult
    private val reports = mutableMapOf<String, BuildResult>()

    private fun build(directory: String, vararg arguments: String): BuildResult =
        NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(directory)).run(*arguments)

    @BeforeAll
    fun runBuilds() {
        workspace = ProjectWorkspace.create("spc").getOrThrow()
        workspace.write(library()).getOrThrow()
        workspace.write(SECOND_VERSION_BUILD).getOrThrow()
        CONSUMERS.forEach { (name, dependencies) -> workspace.write(consumer(name, dependencies)).getOrThrow() }
        BuildLogicSource.copyInto(workspace).getOrThrow()

        libraryPublish = build(LIBRARY, PUBLISH_TO_FOLDER)
        secondPublish = build(SECOND, "publish")
        CONSUMERS.keys.forEach { name ->
            reports[name] = if (name == PLAIN_REQUEST) {
                build(name, "dependencyInsight", "--dependency", "$GROUP:lib-a", "--configuration", "runtimeClasspath")
            } else {
                build(name, "dependencies", "--configuration", "runtimeClasspath")
            }
        }
    }

    @AfterAll
    fun closeWorkspace() {
        workspace.close()
    }
    //endregion

    //region cases
    private fun report(name: String): BuildResult = reports.getValue(name)

    // A line of the dependency report that resolves lib-a to version.
    private fun BuildResult.resolvesLibATo(version: String): Boolean =
        output.lines().any { "$GROUP:lib-a:" in it && ("-> $version" in it || it.trimEnd().endsWith("lib-a:$version")) }

    @Test
    fun `the library and the second version are published to the folder repository`() {
        (MODULES + UMBRELLA).forEach { module ->
            assertEquals(TaskOutcome.SUCCESS, libraryPublish.task(":$module:$PUBLISH_TO_FOLDER")?.outcome, "$module:\n${libraryPublish.output}")
        }
        assertEquals(TaskOutcome.SUCCESS, secondPublish.task(":publish")?.outcome, secondPublish.output)
    }

    // The elements named tag under element, at any depth.
    private fun elements(element: Element, tag: String): List<Element> =
        element.getElementsByTagName(tag).let { found -> (0 until found.length).map { found.item(it) as Element } }

    @Test
    fun `the umbrella's POM manages every pinned module at the pin and holds no strictly`() {
        // A snapshot in a folder repository has a time stamp in its file's name.
        val pom: Path = Files.list(workspace.resolve("repo/io/github/spartanlaboratories/$UMBRELLA/$PIN"))
            .use { files -> files.asSequence().single { "$it".endsWith(".pom") } }
        val text = Files.readString(pom)
        val management = elements(DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(pom.toFile()).documentElement, "dependencyManagement")
        val managed = management.flatMap { elements(it, "dependency") }.map { dependency ->
            listOf("groupId", "artifactId", "version").joinToString(":") { elements(dependency, it).single().textContent.trim() }
        }

        assertEquals(1, management.size, text)
        assertEquals(MODULES.map { "$GROUP:$it:$PIN" }.toSet(), managed.toSet(), text)
        assertFalse("strictly" in text, text)
    }

    @Test
    fun `the umbrella alone resolves with its pinned modules`() {
        val result = report(UMBRELLA_ALONE)

        assertEquals(TaskOutcome.SUCCESS, result.task(":dependencies")?.outcome, result.output)
        assertTrue(result.resolvesLibATo(PIN), result.output)
        assertFalse("FAILED" in result.output, result.output)
    }

    @Test
    fun `a plain request for another version of a pinned module fails, naming the strict constraint`() {
        val result = report(PLAIN_REQUEST)

        assertTrue("Cannot find a version of '$GROUP:lib-a' that satisfies the version constraints" in result.output, result.output)
        assertTrue("strictly $PIN" in result.output, result.output)
    }

    @Test
    fun `a lower request is raised to the pin`() {
        val result = report(LOWER_REQUEST)

        assertEquals(TaskOutcome.SUCCESS, result.task(":dependencies")?.outcome, result.output)
        assertTrue(result.output.lines().any { "$GROUP:lib-a:0.9.0 -> $PIN" in it }, result.output)
        assertFalse("FAILED" in result.output, result.output)
    }

    @Test
    fun `the consumer's own strictly overrides the pin`() {
        val result = report(OWN_STRICTLY)

        assertEquals(TaskOutcome.SUCCESS, result.task(":dependencies")?.outcome, result.output)
        assertTrue(result.resolvesLibATo(SECOND_VERSION), result.output)
        assertFalse("FAILED" in result.output, result.output)
    }

    @Test
    fun `a forced version overrides the pin`() {
        val result = report(FORCED)

        assertEquals(TaskOutcome.SUCCESS, result.task(":dependencies")?.outcome, result.output)
        assertTrue(result.resolvesLibATo(SECOND_VERSION), result.output)
        assertFalse("FAILED" in result.output, result.output)
    }
    //endregion

    //region fixtures
    private companion object {
        const val LIBRARY: String = "library"
        const val SECOND: String = "second"
        const val UMBRELLA: String = "umbrella"
        val MODULES: List<String> = listOf("lib-a", "lib-b")

        // The library's group and version, written out: independent oracles for those of gradle.properties.
        const val GROUP: String = "io.github.spartanlaboratories"
        const val PIN: String = "1.0.0-SNAPSHOT"
        const val SECOND_VERSION: String = "2.0.0"

        const val PUBLISH_TO_FOLDER: String = "publishAllPublicationsToTestFolderRepository"

        const val UMBRELLA_ALONE: String = "umbrella-alone"
        const val PLAIN_REQUEST: String = "plain-request"
        const val LOWER_REQUEST: String = "lower-request"
        const val OWN_STRICTLY: String = "own-strictly"
        const val FORCED: String = "forced"

        val UMBRELLA_DEPENDENCY: String = "    implementation(\"$GROUP:$UMBRELLA:$PIN\")\n"

        // Each consumer's directory name mapped to its dependency declarations and anything after them.
        val CONSUMERS: Map<String, String> = mapOf(
            UMBRELLA_ALONE to UMBRELLA_DEPENDENCY + "}\n",
            PLAIN_REQUEST to UMBRELLA_DEPENDENCY + "    implementation(\"$GROUP:lib-a:$SECOND_VERSION\")\n}\n",
            LOWER_REQUEST to UMBRELLA_DEPENDENCY + "    implementation(\"$GROUP:lib-a:0.9.0\")\n}\n",
            OWN_STRICTLY to UMBRELLA_DEPENDENCY + "    implementation(\"$GROUP:lib-a\") { version { strictly(\"$SECOND_VERSION\") } }\n}\n",
            FORCED to UMBRELLA_DEPENDENCY + "}\n\n" +
                "configurations.configureEach { resolutionStrategy.force(\"$GROUP:lib-a:$SECOND_VERSION\") }\n",
        )

        // Every module of the library also publishes to the folder repository repo/ beside the library.
        //language=kotlin
        val FOLDER_REPOSITORY: String = "\n" + """
            publishing {
                repositories {
                    maven {
                        name = "testFolder"
                        url = uri("../../repo")
                    }
                }
            }
            """.trimIndent() + "\n"

        fun library(): SampleProject {
            val sample = SampleProject.publishedLibraryModules(LIBRARY, *MODULES.toTypedArray(), UMBRELLA)
                .withFile("settings.gradle.kts", LIBRARY_SETTINGS)
                .withFile("lib-a/src/main/kotlin/sample/a/Greeter.kt", GREETER)
                .withFile("$UMBRELLA/build.gradle.kts", UMBRELLA_SCRIPT)
            return (MODULES + UMBRELLA)
                .fold(sample) { project, module ->
                    val script = "$module/build.gradle.kts"
                    project.withFile(script, project.files.getValue(script) + FOLDER_REPOSITORY)
                }
                .under(LIBRARY)
        }

        fun consumer(name: String, dependencies: String): SampleProject =
            SampleProject.EMPTY
                .withFile("settings.gradle.kts", "rootProject.name = \"$name\"\n")
                .withFile(
                    "build.gradle.kts",
                    //language=kotlin
                    """
                    plugins {
                        `java-library`
                    }

                    repositories {
                        maven { url = uri("../repo") }
                        mavenCentral()
                    }

                    dependencies {
                    """.trimIndent() + "\n" + dependencies,
                )
                .under(name)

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
            """.trimIndent() + "\n" + (MODULES + UMBRELLA).joinToString("") { "include(\"$it\")\n" }

        // The repository's umbrella cut to its edges and strict pins.
        //language=kotlin
        val UMBRELLA_SCRIPT: String = """
            plugins {
                id("bottools.published-library")
            }

            spartanBuild { pom { description = "The sample umbrella." } }

            val pin = version.toString()
            dependencies {
                listOf(${MODULES.joinToString { "\"$it\"" }}).forEach { m ->
                    api(project(":${'$'}m"))
                    constraints { api("${'$'}group:${'$'}m") { version { strictly(pin) } } }
                }
            }
            """.trimIndent() + "\n"

        // lib-a at the second version, from a build without the convention plugin.
        val SECOND_VERSION_BUILD: SampleProject = SampleProject.EMPTY
            .withFile("settings.gradle.kts", "rootProject.name = \"lib-a\"\n")
            .withFile(
                "build.gradle.kts",
                //language=kotlin
                """
                plugins {
                    `java-library`
                    `maven-publish`
                }

                group = "$GROUP"
                version = "$SECOND_VERSION"

                publishing {
                    publications {
                        create<MavenPublication>("maven") { from(components["java"]) }
                    }
                    repositories {
                        maven { url = uri("../repo") }
                    }
                }
                """.trimIndent() + "\n",
            )
            .under(SECOND)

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
