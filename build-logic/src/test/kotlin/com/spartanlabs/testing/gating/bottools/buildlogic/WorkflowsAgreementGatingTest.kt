package com.spartanlabs.testing.gating.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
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
 * pinned action commits; the Release workflow holds no write permission, triggers only on the four version-tag
 * patterns and on no branch; and the GitHub Pages workflow grants its deploy scopes to the deploy job alone
 * and assembles the site with `docs/brand/` under `assets/brand/` and the Dokka output under `api/`, the two
 * folders the project site's own checks take as published.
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
        val uses = NEW_WORKFLOWS.flatMap { name ->
            Regex(/*language=RegExp*/ """(?m)uses: (\S+)""").findAll(workflow(name)).map { it.groupValues[1] }.toList()
        }

        assertTrue(uses.isNotEmpty())
        uses.forEach { use -> assertTrue(Regex(/*language=RegExp*/ """^[\w.-]+/[\w./-]+@[0-9a-f]{40}$""").matches(use), "not pinned to a commit: $use") }
        assertEquals(PINNED_COMMITS, uses.map { it.substringAfter('@') }.toSet())
    }

    @Test
    fun `the Release workflow holds no write permission and triggers only on the four version tags`() {
        val release = workflow("release")
        val tags = Regex(/*language=RegExp*/ """(?m)^\s+- '([^']+)'""").findAll(release.substringBefore("permissions:")).map { it.groupValues[1] }.toList()

        assertFalse("write" in release.lines().filterNot { it.trimStart().startsWith("#") }.joinToString("\n"), "a write permission")
        assertEquals(TAG_PATTERNS, tags)
        assertFalse(Regex(/*language=RegExp*/ """(?m)^\s+branches:""").containsMatchIn(release), "a branches trigger")
    }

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

        val TAG_PATTERNS: List<String> = listOf(
            "v[0-9]+.[0-9]+.[0-9]+",
            "[0-9]+.[0-9]+.[0-9]+",
            "v[0-9]+.[0-9]+.[0-9]+[a-z]",
            "[0-9]+.[0-9]+.[0-9]+[a-z]",
        )
    }
}
