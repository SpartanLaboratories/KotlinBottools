package com.spartanlabs.testing.component.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
import TestSet
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.file.FileCollection
import org.gradle.api.tasks.TaskProvider
import org.gradle.api.tasks.testing.Test
import org.gradle.api.tasks.testing.junitplatform.JUnitPlatformOptions
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [BotToolsBuild.registerTestSetTasks] in isolation, on a [ProjectBuilder] project
 * with no plugin applied: the seven tasks it registers, their type and group, that each runs on the
 * JUnit Platform, their description and package filter, the test classes and classpath it wires, and
 * the failure of a second registration on the same project. Also [TestSet]'s rejection of a blank id.
 */
class BotToolsBuildComponentTest {

    private val testSetTaskNames: List<String> = listOf(
        "gatingTest", "componentTest", "integrationTest", "deterministicTest", "e2eTest", "nonfunctionalTest", "uatTest",
    )

    private val project: Project = ProjectBuilder.builder().build()
    private val classesDirs: FileCollection = project.files("classes")
    private val classpath: FileCollection = project.files("cp")

    private fun register(): List<TaskProvider<Test>> = BotToolsBuild.registerTestSetTasks(project, classesDirs, classpath)

    // Gradle instantiates a generated `Test_Decorated` subclass; its superclass is the declared type.
    private fun undecorated(type: Class<*>): Class<*> = if (type.name.endsWith("_Decorated")) type.superclass else type

    @JUnitTest
    fun `seven providers are returned in test set order and the project has exactly those tasks`() {
        // The expected list has no duplicates, so equality with it also rules them out below.
        assertEquals(testSetTaskNames.size, testSetTaskNames.toSet().size)

        val providers = register()

        assertEquals(testSetTaskNames, providers.map { it.name })
        // The project holds these tasks and no others; its names come back sorted, so compare as sets.
        assertEquals(testSetTaskNames.toSet(), project.tasks.names)
    }

    @JUnitTest
    fun `each task is a plain Test task in the verification group`() {
        register().map { it.get() }.forEach { task ->
            assertEquals(Test::class.java, undecorated(task.javaClass))
            assertEquals("verification", task.group)
        }
    }

    @JUnitTest
    fun `each task runs on the JUnit Platform`() {
        // On this plugin-less project nothing but the function itself can have set the platform.
        register().map { it.get() }.forEach { task ->
            assertTrue(
                task.options is JUnitPlatformOptions,
                "${task.name} does not run on the JUnit Platform: ${task.options.javaClass.name}",
            )
        }
    }

    @JUnitTest
    fun `each description is the test set description with a full stop`() {
        register().zip(BotToolsBuild.TEST_SETS).forEach { (provider, testSet) ->
            assertEquals("${testSet.description}.", provider.get().description)
        }
    }

    @JUnitTest
    fun `each task selects exactly its test set package and tolerates no matching tests`() {
        register().zip(BotToolsBuild.TEST_SETS).forEach { (provider, testSet) ->
            val filter = provider.get().filter

            assertEquals(setOf("com.spartanlabs.testing.${testSet.id}.bottools.*"), filter.includePatterns)
            assertFalse(filter.isFailOnNoMatchingTests)
        }
    }

    @JUnitTest
    fun `each task runs the test classes and classpath it was given`() {
        register().map { it.get() }.forEach { task ->
            assertSame(classesDirs, task.testClassesDirs)
            assertSame(classpath, task.classpath)
        }
    }

    @JUnitTest
    fun `a second registration on the same project fails with InvalidUserDataException`() {
        register()

        val failure = assertFailsWith<InvalidUserDataException> { register() }
        assertTrue(failure.message.orEmpty().contains("gatingTest"), "unexpected message: ${failure.message}")
    }

    @JUnitTest
    fun `a test set rejects a blank id`() {
        assertFailsWith<IllegalArgumentException> { TestSet("", "A description") }
        assertFailsWith<IllegalArgumentException> { TestSet("  ", "A description") }
    }
}
