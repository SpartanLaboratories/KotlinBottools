package com.spartanlabs.testing.nonfunctional.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleSource
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Non-functional tests - the legibility of the two dark headers, the landing page's in
 * `website/assets/styles.css` and the API reference's in `docs/dokka/styles/dokka-styles.css`:
 * - the rule that paints the logo in each stylesheet outlines it in cream, so that its navy word "SPARTAN"
 *   can be read;
 * - the version and the buttons of the reference's header have no background of their own, so that below
 *   900px, where Dokka moves them to a second row and paints them flat, the header shows through.
 *
 * The tests hold the declarations, not how a browser paints them. They start no build.
 */
class HeaderStylesheetNonFunctionalTest {

    private val site: String = stylesheet("website/assets/styles.css")
    private val reference: String = stylesheet("docs/dokka/styles/dokka-styles.css")

    private fun stylesheet(path: String): String = ModuleSource.rootFile(path).getOrThrow().replace("\r", "")

    // The declarations of each rule whose selector is exactly [selector] and starts its line.
    private fun rules(css: String, selector: String): List<String> =
        Regex(/*language=RegExp*/ """(?m)^${Regex.escape(selector)} \{([^}]*)\}""").findAll(css).map { it.groupValues[1] }.toList()

    @Test
    fun `each rule that paints the logo outlines it in cream`() {
        // The reference has two `.library-name--link:before` rules; only the one that paints the logo names
        // `--dokka-logo-image-url`.
        val painted = rules(site, ".brand-mark") +
            rules(reference, ".library-name--link:before").filter { "--dokka-logo-image-url" in it }

        assertEquals(2, painted.size, "one rule in each stylesheet paints the logo")
        painted.forEach { assertContains(it, "filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9));") }
    }

    @Test
    fun `the second row of the reference's header has no background of its own`() {
        listOf(".library-version", ".navigation-controls").forEach { selector ->
            assertTrue(
                rules(reference, selector).any { "background: transparent;" in it },
                "$selector keeps the background Dokka gives it below 900px",
            )
        }
    }
}
