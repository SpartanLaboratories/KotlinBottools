package com.spartanlabs.testing.gating.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleSource
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Gating tests - the four workflow files agree with each other and with the repository's required checks:
 * the four required jobs exist under their exact names; no workflow name, job name or concurrency group is
 * shared between files; the CI workflow has no path filter and no job-level condition, which would leave a
 * required check pending or report it passed without running; every action uses one of the six
 * pinned action commits, but for the organization's shared workflow, which the Release workflow calls from its
 * default branch; the Release workflow starts by hand and on a pull request that changes it or
 * `gradle.properties`, grants a write permission to its calling job alone, releases the feature modules and the
 * umbrella by default, is never cut off by another run and passes on the releases it is given; and the GitHub
 * Pages workflow grants its deploy scopes to the deploy job alone and assembles the site with `docs/brand/`
 * under `assets/brand/` and the Dokka output under `api/`, the two folders the project site's own checks take
 * as published.
 *
 * No YAML parser is on the classpath, so the files are read by their shape, line by line. It starts no build.
 */
class WorkflowsAgreementGatingTest {

    private val files: Map<String, String> = WORKFLOWS.associateWith { name ->
        ModuleSource.rootFile(".github/workflows/$name.yml").getOrThrow().replace("\r", "")
    }

    private fun workflow(name: String): String = files.getValue(name)

    // A job's name: the `name:` line at the job's own indentation, four spaces in.
    private fun jobNames(name: String): List<String> =
        Regex(/*language=RegExp*/ """(?m)^ {4}name: (.+)$""").findAll(workflow(name)).map { it.groupValues[1].trim() }.toList()

    private fun workflowName(name: String): String? = Regex(/*language=RegExp*/ """(?m)^name: (.+)$""").find(workflow(name))?.groupValues?.get(1)?.trim()

    private fun concurrencyGroups(name: String): List<String> =
        Regex(/*language=RegExp*/ """(?m)^\s+group: (.+)$""").findAll(workflow(name)).map { it.groupValues[1].trim() }.toList()

    @Test
    fun `the four required checks exist under their exact names`() {
        assertTrue(jobNames("ci").containsAll(REQUIRED_CI_JOBS), "${jobNames("ci")}")
        assertTrue(SECRET_SCAN_JOB in jobNames("secret-scan"), "${jobNames("secret-scan")}")
    }

    @Test
    fun `no workflow name, job name or concurrency group is shared between files`() {
        listOf(::workflowName to "workflow name", ::jobNames to "job name", ::concurrencyGroups to "concurrency group")
            .forEach { (read, what) ->
                val byFile = WORKFLOWS.map { name ->
                    when (val value = read(name)) {
                        is List<*> -> value.map { it.toString() }
                        null -> emptyList()
                        else -> listOf(value.toString())
                    }
                }
                val all = byFile.flatten()
                assertEquals(all.toSet().size, all.size, "a $what is shared: $all")
            }
        assertEquals("GitHub Pages", workflowName("pages"))
    }

    @Test
    fun `the CI workflow has no path filter and no job-level condition`() {
        val ci = workflow("ci")

        assertFalse(Regex(/*language=RegExp*/ """(?m)^\s+paths(-ignore)?:""").containsMatchIn(ci), "a paths filter in ci.yml")
        assertFalse(Regex(/*language=RegExp*/ """(?m)^ {2,4}if:""").containsMatchIn(ci), "a workflow- or job-level if: in ci.yml")
    }

    @Test
    fun `every action is pinned to one of the six planned commits`() {
        val uses = NEW_WORKFLOWS.associateWith { name ->
            Regex(/*language=RegExp*/ """(?m)uses: (\S+)""").findAll(workflow(name)).map { it.groupValues[1] }.toList()
        }
        // The one exception: the Release workflow calls the organization's shared workflow from its default branch.
        val pinned = uses.flatMap { (name, used) -> if (name == "release") used - SHARED_RELEASE_WORKFLOW else used }

        assertEquals(1, uses.getValue("release").count { it == SHARED_RELEASE_WORKFLOW }, "${uses.getValue("release")}")
        assertTrue(pinned.isNotEmpty())
        pinned.forEach { use -> assertTrue(Regex(/*language=RegExp*/ """^[\w.-]+/[\w./-]+@[0-9a-f]{40}$""").matches(use), "not pinned to a commit: $use") }
        assertEquals(PINNED_COMMITS, pinned.map { it.substringAfter('@') }.toSet())
    }

    //region the Release workflow
    // The Release workflow with its comments taken out. A `#` starts one at a line's start or after a space.
    private fun releaseCode(): String = workflow("release").replace(Regex(/*language=RegExp*/ """(?m)(?:^|\s)#.*$"""), "")

    @Test
    fun `the Release workflow starts by hand and on a pull request that changes it or gradle properties, and on nothing else`() {
        val triggers = releaseCode().substringAfter("\non:\n", "").substringBefore("\npermissions:")
        // A trigger is a key two spaces in; the paths are the entries of the one list among the triggers.
        val keys = Regex(/*language=RegExp*/ """(?m)^ {2}([\w-]+):""").findAll(triggers).map { it.groupValues[1] }.toList()
        val paths = Regex(/*language=RegExp*/ """(?m)^\s+- (\S+)$""").findAll(triggers.substringAfter("\n    paths:\n", "")).map { it.groupValues[1] }.toList()

        assertEquals(setOf("workflow_dispatch", "pull_request"), keys.toSet(), triggers)
        assertEquals(setOf(".github/workflows/release.yml", "gradle.properties"), paths.toSet(), triggers)
        assertEquals(2, paths.size, triggers)
    }

    @Test
    fun `only the calling job of the Release workflow may write`() {
        val release = releaseCode()
        val beforeJobs = release.substringBefore("\njobs:")
        val writes = release.lines().filter { "write" in it }.map { it.trim() }

        assertTrue(Regex(/*language=RegExp*/ """(?m)^permissions:\n {2}contents: read\n(?! )""").containsMatchIn(beforeJobs), "the workflow's permissions are not contents: read alone")
        assertEquals(listOf("contents: write"), writes)
        assertFalse("write" in beforeJobs, "write is granted outside the job")
    }

    @Test
    fun `the Release workflow releases the feature modules and the umbrella by default`() {
        // The text after `||` in the `modules` the job passes on: what an empty input stands for.
        val default = Regex(/*language=RegExp*/ """(?m)^ {6}modules: \$\{\{ inputs\.modules \|\| '([^']*)' \}\}$""").find(releaseCode())?.groupValues?.get(1)

        assertEquals((BotToolsBuild.FEATURE_MODULES + BotToolsBuild.UMBRELLA).joinToString(" ") { ":$it" }, default)
    }

    @Test
    fun `no run of the Release workflow cuts off another, and the releases it is given reach the shared workflow`() {
        val release = releaseCode()

        assertTrue(Regex(/*language=RegExp*/ """(?m)^ {2}cancel-in-progress: false$""").containsMatchIn(release), "a release may be cut off by another")
        assertTrue(Regex(/*language=RegExp*/ """(?m)^ {6}releases: \$\{\{ inputs\.releases \|\| '' \}\}$""").containsMatchIn(release), "the releases are not passed on")
    }
    //endregion

    @Test
    fun `the GitHub Pages workflow grants its deploy scopes to the deploy job alone`() {
        val pages = workflow("pages")
        val beforeJobs = pages.substringBefore("\njobs:")
        val deployJob = pages.substringAfter("\n  deploy:")
        val otherJobs = pages.substringAfter("\njobs:").substringBefore("\n  deploy:")

        assertTrue(Regex(/*language=RegExp*/ """(?m)^permissions:\n {2}contents: read$""").containsMatchIn(beforeJobs), "no workflow-level contents: read")
        listOf("pages: write", "id-token: write").forEach { scope ->
            assertTrue(scope in deployJob, "$scope is not in the deploy job")
            assertFalse(scope in beforeJobs || scope in otherJobs, "$scope is granted outside the deploy job")
        }
        assertTrue(Regex(/*language=RegExp*/ """(?m)^\s+cancel-in-progress: false$""").containsMatchIn(pages), "deployments may cancel one another")
        assertTrue(Regex(/*language=RegExp*/ """(?m)^\s+include-hidden-files: true""").containsMatchIn(pages), ".nojekyll would be dropped")
    }

    @Test
    fun `the GitHub Pages workflow publishes docs brand under assets brand and the Dokka output under api`() {
        // The step runs from its name line to the next step, the next line that opens a list item at its indentation.
        val assemble = workflow("pages").substringAfter("- name: Assemble _site\n", "").substringBefore("\n      - ")

        assertTrue(assemble.isNotEmpty(), "no 'Assemble _site' step in pages.yml")
        assertTrue(Regex(/*language=RegExp*/ """(?m)^\s+cp -R docs/brand/\. _site/assets/brand/\s*(#.*)?$""").containsMatchIn(assemble), assemble)
        assertTrue(Regex(/*language=RegExp*/ """(?m)^\s+docs="build/dokka/html"\s*(#.*)?$""").containsMatchIn(assemble), assemble)
        assertTrue(Regex("""(?m)^\s+cp -R "\${'$'}docs" _site/api\s*(#.*)?$""").containsMatchIn(assemble), assemble)
    }

    private companion object {
        val NEW_WORKFLOWS: List<String> = listOf("ci", "pages", "release")
        val WORKFLOWS: List<String> = NEW_WORKFLOWS + "secret-scan"

        val REQUIRED_CI_JOBS: List<String> = listOf("Build (gradlew build)", "API docs (Dokka)", "build-logic (TestKit)")
        const val SECRET_SCAN_JOB: String = "Secret scan (gitleaks)"

        // The six pinned action commits, each the commit its release tag points at.
        val PINNED_COMMITS: Set<String> = setOf(
            "3d3c42e5aac5ba805825da76410c181273ba90b1", // actions/checkout v7.0.1
            "d1374f8ac74474200d16ef8ecee22c7ae7a51880", // actions/setup-java v6.3.0
            "0723195856401067f7a2779048b490ace7a47d7c", // gradle/actions/setup-gradle v5.0.2
            "fc324d3547104276b827a68afc52ff2a11cc49c9", // actions/upload-pages-artifact v5.0.0
            "368f82528645a54fb793d4d04e342629a3f51346", // actions/deploy-pages v5.0.1
            "cf430e030ddbb5b0abf93d22962f4752f3646cd9", // actions/upload-artifact v7.0.2
        )

        // The organization's release workflow, which the Release workflow calls.
        const val SHARED_RELEASE_WORKFLOW: String = "SpartanLaboratories/.github/.github/workflows/library-release.yml@main"
    }
}
