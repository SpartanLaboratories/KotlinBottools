package com.spartanlabs.testing.nonfunctional.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleSource
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Non-functional tests - the accessibility and link integrity of the project site's two hand-written
 * pages, `website/index.html` and `website/404.html`:
 * - each page declares its language on `<html lang="…">`, has exactly one `<main>` and at least one heading;
 * - every `<img>` carries an `alt` attribute, empty for a decorative image;
 * - every `<button>` has an accessible name: text content, `aria-label` or `aria-labelledby`;
 * - every in-page link `href="#x"`, the skip link among them, has an element with `id="x"` on the same page,
 *   and so has every id an `aria-controls` names;
 * - every relative `href` and `src` names something the published site holds. `.github/workflows/pages.yml`
 *   publishes `website/` at the root, `docs/brand/` under `assets/brand/` and the API reference under `api/`:
 *   a target under `assets/brand/` names a file of `docs/brand/`; `api/` itself is accepted, and
 *   `api/<module>/` only when `<module>/src/main/kotlin` holds a Kotlin file, since the reference has pages
 *   only for a module with source; any other target names a file of `website/`. The 404 page links from the
 *   site's root, `/KotlinBottools/`, which stands for `website/`; a link that ends in `/` names that folder's
 *   `index.html`.
 *
 * No HTML parser is on the classpath, so the pages are read by their shape, with regular expressions over
 * their text. The pages are read with [ModuleSource]; a folder and a binary file are looked up under the
 * repository root that [ModuleSource.ROOT_PROPERTY] names, which [ModuleSource] has no function for. It
 * starts no build.
 */
class ProjectSiteAccessibilityNonFunctionalTest {

    private val pages: Map<String, String> = PAGES.associateWith { name ->
        ModuleSource.rootFile("$SITE/$name").getOrThrow().replace("\r", "")
    }

    private val root: Path by lazy {
        Path.of(assertNotNull(System.getProperty(ModuleSource.ROOT_PROPERTY), "${ModuleSource.ROOT_PROPERTY} is not set"))
    }

    private fun existsUnderRoot(path: String): Boolean = Files.isRegularFile(root.resolve(path).normalize())

    private fun hasKotlinSource(module: String): Boolean {
        val folder = root.resolve("$module/src/main/kotlin")
        if (!Files.isDirectory(folder)) return false
        return Files.walk(folder).use { files -> files.asSequence().any { Files.isRegularFile(it) && it.toString().endsWith(".kt") } }
    }

    // Whether the published site holds [path], a path under the site's root as [sitePath] gives it.
    private fun published(path: String): Boolean =
        when {
            path.startsWith(BRAND_FOLDER) -> existsUnderRoot("docs/brand/" + path.removePrefix(BRAND_FOLDER))
            path == API_FOLDER + "index.html" -> true
            path.startsWith(API_FOLDER) && '/' in path.removePrefix(API_FOLDER) ->
                hasKotlinSource(path.removePrefix(API_FOLDER).substringBefore('/'))
            path.startsWith(API_FOLDER) -> true
            else -> existsUnderRoot("$SITE/$path")
        }

    // The value of each `name="…"` attribute in [text].
    private fun attributeValues(text: String, name: String): List<String> =
        Regex(/*language=RegExp*/ """\b$name="([^"]*)"""").findAll(text).map { it.groupValues[1] }.toList()

    private fun isExternal(target: String): Boolean = Regex(/*language=RegExp*/ """^([a-zA-Z][a-zA-Z0-9+.-]*:|//)""").containsMatchIn(target)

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
            val lang = Regex(/*language=RegExp*/ """<html\b[^>]*\blang="([^"]*)"""").find(text)?.groupValues?.get(1)
            assertTrue(!lang.isNullOrBlank(), "$name: <html> has no lang value")
            assertEquals(1, Regex(/*language=RegExp*/ """<main\b""").findAll(text).count(), "$name: not exactly one <main>")
        }
    }

    @Test
    fun `each page has at least one heading`() {
        pages.forEach { (name, text) ->
            assertTrue(Regex(/*language=RegExp*/ """<h[1-6]\b""").containsMatchIn(text), "$name: no heading")
        }
    }

    @Test
    fun `every id an aria-controls names is on the same page`() {
        pages.forEach { (name, text) ->
            val ids = attributeValues(text, "id").toSet()
            attributeValues(text, "aria-controls").flatMap { it.trim().split(Regex(/*language=RegExp*/ """\s+""")) }.filter { it.isNotEmpty() }.forEach { id ->
                assertTrue(id in ids, "$name: aria-controls names $id, which no element has")
            }
        }
    }

    @Test
    fun `every image has an alt attribute`() {
        pages.forEach { (name, text) ->
            Regex(/*language=RegExp*/ """<img\b[^>]*>""").findAll(text).forEach { image ->
                assertTrue(Regex(/*language=RegExp*/ """\balt="""").containsMatchIn(image.value), "$name: an image has no alt: ${image.value}")
            }
        }
    }

    @Test
    fun `every button has an accessible name`() {
        pages.forEach { (name, text) ->
            Regex(/*language=RegExp*/ """(?s)<button\b([^>]*)>(.*?)</button>""").findAll(text).forEach { button ->
                val attributes = button.groupValues[1]
                val label = (attributeValues(attributes, "aria-label") + attributeValues(attributes, "aria-labelledby")).any { it.isNotBlank() }
                val content = button.groupValues[2].replace(Regex(/*language=RegExp*/ """<[^>]*>"""), "").isNotBlank()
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
    fun `every relative link and source names something the published site holds`() {
        pages.forEach { (name, text) ->
            (attributeValues(text, "href") + attributeValues(text, "src"))
                .filterNot { it.startsWith("#") || isExternal(it) }
                .forEach { target ->
                    val path = assertNotNull(sitePath(target), "$name: $target is outside the site")
                    assertTrue(published(path), "$name: $target is not in the published site")
                }
        }
    }

    private companion object {
        const val SITE: String = "website"
        const val SITE_ROOT: String = "/KotlinBottools/"
        val PAGES: List<String> = listOf("index.html", "404.html")

        // The folders the GitHub Pages workflow adds to the site: the API reference and docs/brand/.
        const val API_FOLDER: String = "api/"
        const val BRAND_FOLDER: String = "assets/brand/"
    }
}
