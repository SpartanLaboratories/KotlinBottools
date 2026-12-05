package com.spartanlabs.testing.nonfunctional.bottools.buildlogic

import com.spartanlabs.testing.support.bottools.buildlogic.ModuleSource
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test

/**
 * Non-functional tests - the accessibility and link integrity of the project site's two hand-written
 * pages, `website/index.html` and `website/404.html`:
 * - each page declares its language on `<html lang="…">` and has exactly one `<main>`;
 * - every `<img>` carries an `alt` attribute, empty for a decorative image;
 * - every `<button>` has an accessible name: text content, `aria-label` or `aria-labelledby`;
 * - every in-page link `href="#x"`, the skip link among them, has an element with `id="x"` on the same page;
 * - every relative `href` and `src` names a file under `website/`, or lies under `api/` or `assets/brand/`,
 *   which `.github/workflows/pages.yml` supplies when it publishes the site. The 404 page links from the
 *   site's root, `/KotlinBottools/`, which stands for `website/`; a link that ends in `/` names that
 *   folder's `index.html`.
 *
 * No HTML parser is on the classpath, so the pages are read by their shape, with regular expressions over
 * their text. It starts no build.
 */
class ProjectSiteAccessibilityNonFunctionalTest {

    private val pages: Map<String, String> = PAGES.associateWith { name ->
        ModuleSource.rootFile("$SITE/$name").getOrThrow().replace("\r", "")
    }

    // The value of each `name="…"` attribute in [text].
    private fun attributeValues(text: String, name: String): List<String> =
        Regex("""\b$name="([^"]*)"""").findAll(text).map { it.groupValues[1] }.toList()

    private fun isExternal(target: String): Boolean = Regex("""^([a-zA-Z][a-zA-Z0-9+.-]*:|//)""").containsMatchIn(target)

    // A target as a path under website/: the query and fragment dropped, the 404 page's site-root prefix
    // removed, and a folder link pointed at its index.html. `null` for a root-absolute path outside the site.
    private fun sitePath(target: String): String? {
        val path = target.substringBefore('#').substringBefore('?')
        val relative = when {
            path.startsWith(SITE_ROOT) -> path.removePrefix(SITE_ROOT)
            path.startsWith("/") -> return null
            else -> path
        }
        return if (relative.isEmpty() || relative.endsWith("/")) "${relative}index.html" else relative
    }

    @Test
    fun `each page declares its language and has exactly one main element`() {
        pages.forEach { (name, text) ->
            val lang = Regex("""<html\b[^>]*\blang="([^"]*)"""").find(text)?.groupValues?.get(1)
            assertTrue(!lang.isNullOrBlank(), "$name: <html> has no lang value")
            assertEquals(1, Regex("""<main\b""").findAll(text).count(), "$name: not exactly one <main>")
        }
    }

    @Test
    fun `every image has an alt attribute`() {
        pages.forEach { (name, text) ->
            Regex("""<img\b[^>]*>""").findAll(text).forEach { image ->
                assertTrue(Regex("""\balt="""").containsMatchIn(image.value), "$name: an image has no alt: ${image.value}")
            }
        }
    }

    @Test
    fun `every button has an accessible name`() {
        pages.forEach { (name, text) ->
            Regex("""(?s)<button\b([^>]*)>(.*?)</button>""").findAll(text).forEach { button ->
                val attributes = button.groupValues[1]
                val label = (attributeValues(attributes, "aria-label") + attributeValues(attributes, "aria-labelledby")).any { it.isNotBlank() }
                val content = button.groupValues[2].replace(Regex("""<[^>]*>"""), "").isNotBlank()
                assertTrue(label || content, "$name: a button has no accessible name: <button$attributes>")
            }
        }
    }

    @Test
    fun `every in-page link has its target on the same page`() {
        pages.forEach { (name, text) ->
            val ids = attributeValues(text, "id").toSet()
            attributeValues(text, "href").filter { it.startsWith("#") && it.length > 1 }.forEach { link ->
                assertTrue(link.removePrefix("#") in ids, "$name: $link has no element with that id")
            }
        }
    }

    @Test
    fun `every relative link and source names a file of the site or a folder the publication supplies`() {
        pages.forEach { (name, text) ->
            (attributeValues(text, "href") + attributeValues(text, "src"))
                .filterNot { it.startsWith("#") || isExternal(it) }
                .forEach { target ->
                    val path = assertNotNull(sitePath(target), "$name: $target is outside the site")
                    val supplied = PUBLISHED_FOLDERS.any { path.startsWith(it) }
                    assertTrue(supplied || ModuleSource.rootFile("$SITE/$path").isSuccess, "$name: $target names no file under $SITE/")
                }
        }
    }

    private companion object {
        const val SITE: String = "website"
        const val SITE_ROOT: String = "/KotlinBottools/"
        val PAGES: List<String> = listOf("index.html", "404.html")

        // Folders the GitHub Pages workflow adds to the site when it publishes it.
        val PUBLISHED_FOLDERS: List<String> = listOf("api/", "assets/brand/")
    }
}
