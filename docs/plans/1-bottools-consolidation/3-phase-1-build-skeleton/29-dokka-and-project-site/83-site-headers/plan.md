# The dark headers: the logo's word and the narrow header's second row — plan

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#83](https://github.com/SpartanLaboratories/KotlinBottools/issues/83),
  *"The word "SPARTAN" in the current logo cannot be read on the site's and the API reference's dark headers"*, and
  [#85](https://github.com/SpartanLaboratories/KotlinBottools/issues/85), *"The Dokka theme leaves the version row black in
  the API reference's header on narrow screens"*, which the same change closes.
- **Corrects:** the header themes built for [#29](https://github.com/SpartanLaboratories/KotlinBottools/issues/29)
  ([its plan](../plan.md)).
- **Architecture:** none of its own. The fix is unit `site-headers` of the
  [roadmap of #94](../../../../94-bottools-and-magicbot/architecture.md#101-the-units-in-order), and it needs no other unit.
- **Branch:** `fix/issue-83-site-headers`, from `main`; this plan is committed on it with the fix.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is released. `pages.yml` republishes the site and the reference when the
  change lands on `main`.

---

## Requirements

- On the dark headers of the landing page and of the API reference, the logo has a cream outline that follows its shape, so
  that its navy word "SPARTAN" can be read.
- Below 900 px, the second row of the API reference's header, the version and the theme and search buttons, stands on the
  header's own wash, with no flat block behind either.
- At a phone's width the logo's lower edge is whole.
- The logo file, the glow's declaration, the public API and the version do not change.

---

## Root cause

- **The word.** The only thing either stylesheet puts behind the logo is a round glow that ends at the box's nearest side,
  `radial-gradient(circle closest-side, …, transparent 100%)`: `website/assets/styles.css:35` and `:68`, painted by
  `.brand-mark` (`:144-147`); `docs/dokka/styles/dokka-styles.css:208` and `:216`, painted by `.library-name--link:before`
  (`:228-234`). The logo in use since commit `20fd0cd` fills its square (opaque from 6% to 94% of its width; the one before
  it, from 13% to 87%), so the ends of "SPARTAN" stand outside the circle, on a header nearly as dark as the letters.
- **The two blocks.** Below 900 px, Dokka 2.3.0's `ui-kit.min.css` paints both elements of the header's second row flat:
  `.library-version` in `var(--color-b100)`, which is `#000`, and `.navigation-controls` in `var(--color-text)`, which this
  theme sets to `#14202e` (`dokka-styles.css:39`). `dokka-styles.css` has no rule for either element.

---

## Fix

### The landing page

In `website/assets/styles.css`, `.brand-mark` gains the declaration below, and the comment above it (`:143`) says that the
outline keeps the navy lettering legible.

```css
filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9));
```

### The API reference

All in `docs/dokka/styles/dokka-styles.css`.

- The same declaration goes into the `.library-name--link:before` rule that paints the logo (`:228`), not the one that sizes
  it (`:116`). The comment above the rule and the backgrounds region's line on the logo (`:201`) name the outline.
- Two new rules follow `.library-name--link:hover` (`:131-133`), outside any media query. ui-kit's rules have the same
  specificity and this sheet is linked after them; from 900 px up neither element has a background to lose.

```css
/* Below 900px Dokka moves the version to the header's second row and paints it black; the header shows through instead. */
.library-version {
    background: transparent;
}

/* Below 900px Dokka also paints the buttons beside it flat, in the page's text colour; the header shows through instead. */
.navigation-controls {
    background: transparent;
}
```

### The changelog

`CHANGELOG.md` gains two entries under `## [Unreleased]`, `### Fixed`:

- "The project site and the API reference: the header's logo has a cream outline, so that its word "SPARTAN" can be read on
  the dark header."
- "The API reference: below 900 px the version and the theme and search buttons in the header no longer stand on flat
  blocks."

No README changes.

---

## Regression test

Set: nonfunctional (accessibility). Package: `com.spartanlabs.testing.nonfunctional.bottools.buildlogic`. New file:
`build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt`.
It reads the two stylesheets, `site` and `reference`, with `ModuleSource.rootFile`, without their carriage returns.

```kotlin
// The declarations of each rule whose selector is exactly [selector] and starts its line.
private fun rules(css: String, selector: String): List<String> =
    Regex("""(?m)^${Regex.escape(selector)} \{([^}]*)\}""").findAll(css).map { it.groupValues[1] }.toList()

@Test
fun `each rule that paints the logo outlines it in cream`() {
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
```

Both fail today. The class KDoc lists the two behaviours.

The `nonfunctionalTest` task in `build-logic/build.gradle.kts` takes the stylesheets as inputs; without this, an edit to one
leaves the task up to date. Its description and the comment above its inputs name them.

```kotlin
inputs.files("../website/assets/styles.css", "../docs/dokka/styles/dokka-styles.css")
    .withPropertyName("headerStylesheets").withPathSensitivity(PathSensitivity.RELATIVE)
```

Run: `./gradlew -p build-logic nonfunctionalTest --tests "*HeaderStylesheetNonFunctionalTest"`.

The test holds the declarations, not what they look like. Both headers are also looked at in a browser, at 390 px and at a
desktop width: on the site assembled as `website/README.md` says, and on the reference that
`./gradlew dokkaGeneratePublicationHtml` writes.

---

## Risks

- **Contrast of the two words**, letters against the pixels around them, on both headers in Chromium. "SPARTAN" goes from
  about 1.0:1 at its ends and 1.3:1 in its middle to between 2.7:1 and 4.1:1. "LABORATORIES", the smallest lettering, goes
  from 3.3:1 or more down to between 1.5:1 and 1.9:1.
- **The glow brightens too.** The filter works on everything the element paints, the glow included: at its centre
  `rgb(183, 177, 164)` becomes `rgb(219, 209, 189)`, and 17 px out `rgb(69, 67, 68)` becomes `rgb(111, 105, 99)`. Filtering
  the logo alone would need the glow moved to another element in both headers.
- **The lower edge at phone width.** The 56 px logo reaches 2 px into the version row of the reference's header and is
  painted above it, so its lower edge and outline are whole.
- **Copies of the theme.** MagicBot's site takes its theme from here: the declarations stand in the stylesheets themselves,
  and nothing in the build adds them. The change that replaces this copy with the shared theme moves or removes the test.

---

## Non-goals

- The shared Dokka theme of SpartanLabsBuildFramework
  ([#22](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22)), which is to replace this copy: the
  same outline is a change in that repository.
- The logo file, the glow and the header colours.
- Below 900 px the top 1.4 px of the logo's drawing lie above the page's edge, because the 56 px logo is centred in a 52 px
  row. Neither issue covers it; it is a follow-up.

---

## Version control

Branch `fix/issue-83-site-headers`. One `fix(site):` change: the two stylesheets, the test and its input, the CHANGELOG
entries and this plan. It closes #83 and #85. No version bump.
