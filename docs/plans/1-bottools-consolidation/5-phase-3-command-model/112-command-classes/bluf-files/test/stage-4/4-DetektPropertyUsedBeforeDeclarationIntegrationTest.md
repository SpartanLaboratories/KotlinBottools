# DetektPropertyUsedBeforeDeclarationIntegrationTest.kt (stage 4)

## What

An integration test that runs real builds and shows that the rule fails `check`. Five cases.

## Why

A configuration line proves nothing by itself: a rule that needs types is skipped where they are missing.

## Where

- **Location:** `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektPropertyUsedBeforeDeclarationIntegrationTest.kt`
- **Integration:** writes a sample library that applies `bottools.published-library`, then runs `apiDump`, `detekt` and `check`. Run by `./gradlew -p build-logic integrationTest`.
- **Impact:** test code only. Three nested builds, so it is one of the slower tests.

## How

```kotlin
package com.spartanlabs.testing.integration.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.NestedBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ProjectWorkspace
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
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
 * Integration tests - TestKit checks that detekt's `PropertyUsedBeforeDeclaration` rule, which
 * `config/detekt/detekt.yml` switches on, runs in `check` through `bottools.published-library`. The rule needs type
 * resolution, which only the per-compilation tasks have, so:
 * - a class whose `init` reads a property declared below it, through a function, which the compiler accepts, fails
 *   `check` at `detektMain`, naming the rule and the file, while the plain `detekt` task passes on the same project;
 * - the same class with the property above its `init` is not reported.
 *
 * The project is built with the repository's configuration, which the sample projects write unchanged. It turns detekt's
 * debug output on, and no detekt output holds the line detekt prints when its analysis met compiler errors.
 *
 * `apiDump` runs in a build of its own before `check`, which also runs `apiCheck`. Every build runs with
 * [NestedBuild.run], so that each test fails on its own assertion.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DetektPropertyUsedBeforeDeclarationIntegrationTest {

    //region setup
    private lateinit var workspace: ProjectWorkspace

    private lateinit var dump: BuildResult
    private lateinit var plainDetekt: BuildResult
    private lateinit var check: BuildResult

    @BeforeAll
    fun runBuilds() {
        val library = SampleProject.publishedLibrary("sample")
        val seeded = library
            .withFile("build.gradle.kts", library.files.getValue("build.gradle.kts") + DEBUG)
            .withFile("$MAIN/$BELOW_FILE", READS_BELOW)
            .withFile("$MAIN/$ABOVE_FILE", READS_ABOVE)

        workspace = ProjectWorkspace.create("dpb").getOrThrow()
        workspace.write(seeded).getOrThrow()
        NestedBuild(workspace).also { build ->
            dump = build.run("apiDump")
            // Before check, which runs the plain task too and would leave it up to date.
            plainDetekt = build.run("detekt")
            check = build.run("check")
        }
    }

    @AfterAll
    fun closeWorkspace() = workspace.close()
    //endregion

    //region cases
    // detekt's finding lines. Its debug output names files and rules too, on lines that do not start this way.
    private fun BuildResult.findings(): Sequence<String> = output.lineSequence().filter { it.startsWith(FINDING) }

    @Test
    fun `every fixture compiles`() =
        assertEquals(TaskOutcome.SUCCESS, dump.task(":compileKotlin")?.outcome, dump.output)

    @Test
    fun `a property read above its declaration fails check at detektMain, naming the rule`() {
        assertEquals(TaskOutcome.FAILED, check.task(":detektMain")?.outcome, check.output)
        assertTrue(check.findings().any { RULE in it && BELOW_FILE in it }, check.output)
    }

    @Test
    fun `the plain detekt task, which resolves no types, passes on the same project`() {
        assertEquals(TaskOutcome.SUCCESS, plainDetekt.task(":detekt")?.outcome, plainDetekt.output)
        assertEquals(emptyList(), plainDetekt.findings().toList(), plainDetekt.output)
    }

    @Test
    fun `a property declared above its reader is not reported`() =
        assertFalse(check.findings().any { ABOVE_FILE in it }, check.output)

    @Test
    fun `no detekt analysis meets compiler errors`() {
        listOf(plainDetekt, check).forEach { result -> assertFalse(COMPILER_ERRORS_LINE in result.output, result.output) }
    }
    //endregion

    //region fixtures
    private companion object {
        const val RULE: String = "PropertyUsedBeforeDeclaration"

        // How detekt starts the line of a finding.
        const val FINDING: String = "e: "

        // The line detekt prints when its analysis met compiler errors; the count before it varies.
        const val COMPILER_ERRORS_LINE: String = "compiler errors found during analysis"

        const val MAIN: String = "src/main/kotlin/sample"
        const val BELOW_FILE: String = "ReadsBelow.kt"
        const val ABOVE_FILE: String = "ReadsAbove.kt"

        // detekt's debug output.
        //language=kotlin
        val DEBUG: String = "\n" + """
            detekt {
                debug = true
            }
            """.trimIndent() + "\n"

        //language=kotlin
        val READS_BELOW: String = """
            package sample

            internal class ReadsBelow {
                init {
                    greet()
                }

                private val word: String = "Hello"

                private fun greet() {
                    check(word.isNotEmpty())
                }
            }
            """.trimIndent() + "\n"

        //language=kotlin
        val READS_ABOVE: String = """
            package sample

            internal class ReadsAbove {
                private val word: String = "Hello"

                init {
                    greet()
                }

                private fun greet() {
                    check(word.isNotEmpty())
                }
            }
            """.trimIndent() + "\n"
    }
    //endregion
}
```

- `ReadsBelow` breaks the rule through a function, which the compiler accepts; `check` fails at `detektMain` and names the rule and the file.
- `ReadsAbove` is the same class in the right order and is not reported.
- The plain `detekt` task passes on the same project, which shows that the rule needs types.
- The last case makes sure that detekt met no compiler errors, which would make its silence mean nothing.
