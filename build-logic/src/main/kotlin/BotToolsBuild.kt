//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.publish.tasks.GenerateModuleMetadata
import org.gradle.api.tasks.TaskProvider
import org.gradle.kotlin.dsl.register
//endregion

/**
 * Constants and helpers of the BotTools build, read by the convention plugin of this build, by the umbrella's build
 * script and by this build's tests.
 */
object BotToolsBuild {
    //region the build constants
    /**
     * The fully qualified name of the opt-in annotation that marks experimental API. A declaration
     * that carries it is left out of the public API dumps.
     */
    const val EXPERIMENTAL_MARKER: String = "com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi"

    /** The name of the umbrella module, which brings in every module of [FEATURE_MODULES]. */
    const val UMBRELLA: String = "bottools"

    /**
     * The task name `verifyNoPublishedTestFixtures`: the check that no generated Gradle Module Metadata file carries a
     * test-fixtures variant or capability.
     */
    const val VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK: String = "verifyNoPublishedTestFixtures"

    /** The five feature modules, by project directory name, in this order, as a read-only list. */
    val FEATURE_MODULES: List<String> = listOf(
        "bottools-core",
        "bottools-data-sqlite",
        "bottools-http",
        "bottools-stats",
        "bottools-plugins",
    )
    //endregion

    //region the task registration
    /**
     * Registers the [VerifyNoPublishedTestFixtures] task `verifyNoPublishedTestFixtures` on [project], checking every Gradle Module
     * Metadata file the project generates. The caller wires it into `check` and before every publication. On success the task
     * writes its one-line summary to `build/reports/published-test-fixtures/verifyNoPublishedTestFixtures.txt`; on failure it
     * writes nothing.
     *
     * @param project the module the task is registered on.
     * @return the task provider.
     * @throws org.gradle.api.InvalidUserDataException if a task named `verifyNoPublishedTestFixtures` already exists on [project].
     */
    fun registerVerifyNoPublishedTestFixtures(project: Project): TaskProvider<VerifyNoPublishedTestFixtures> =
        project.tasks.register<VerifyNoPublishedTestFixtures>(VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK) {
            group = "verification"
            description = "Verifies that no test-fixtures variant or capability is published in the Gradle Module Metadata."
            // Every publication's metadata, whichever task generates it and whenever the publication is created: the collection
            // is read when the task graph is built.
            moduleMetadata.from(project.tasks.withType(GenerateModuleMetadata::class.java))
            report.set(project.layout.buildDirectory.file("reports/published-test-fixtures/$VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK.txt"))
        }.also { project.logger.info("bottools: registered {} in {}", VERIFY_NO_PUBLISHED_TEST_FIXTURES_TASK, project.path) }
    //endregion
}
