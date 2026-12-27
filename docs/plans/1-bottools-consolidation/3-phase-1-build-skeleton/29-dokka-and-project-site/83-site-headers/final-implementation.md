# The dark headers: the logo's word and the narrow header's second row — as built

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#83](https://github.com/SpartanLaboratories/KotlinBottools/issues/83),
  *"The word "SPARTAN" in the current logo cannot be read on the site's and the API reference's dark headers"*, and
  [#85](https://github.com/SpartanLaboratories/KotlinBottools/issues/85), *"The Dokka theme leaves the version row black in
  the API reference's header on narrow screens"*.
- **Plan:** [`plan.md`](plan.md).
- **Consequences:** its follow-ups and known gaps are in the consequences of Phase 1,
  [§5](../../consequences.md#5-known-gaps) and [§6](../../consequences.md#6-follow-ups).
- **Branch:** `fix/issue-83-site-headers`.

---

## The code

Built as [the plan states it](plan.md#fix).

- **The landing page** (`website/assets/styles.css`): `.brand-mark` has
  `filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9));`.
- **The API reference** (`docs/dokka/styles/dokka-styles.css`): the `.library-name--link:before` rule that paints the logo
  has the same declaration, and `.library-version` and `.navigation-controls` have `background: transparent;`.
- **Comments:** the comments over the logo's rules and the backgrounds region's line on the logo name the outline; a comment
  at each outline says what its blur and its colour are for.
- **CHANGELOG:** two entries under `## [Unreleased]`, `### Fixed`.

The logo file, the glow's declaration, the public API and the version, `1.0.0-SNAPSHOT`, are unchanged.

---

## The tests

- **Nonfunctional set:** `HeaderStylesheetNonFunctionalTest` in `build-logic`, with the cases
  `each rule that paints the logo outlines it in cream` and
  `the second row of the reference's header has no background of its own`. A comment in the first says how it tells the
  logo's two rules in the reference apart.
- **Its inputs:** `nonfunctionalTest` takes both stylesheets as task inputs, and its description names them.

Against the stylesheets without the change both cases fail: the logo's at the `.brand-mark` rule, the second row's at
`.library-version`. With `.navigation-controls` alone altered, the second fails. With the change both pass.

---

## Acceptance and measurements

Every [requirement of the plan](plan.md#requirements) is met.

| Run | Result |
|---|---|
| `./gradlew -p build-logic nonfunctionalTest --tests "*HeaderStylesheetNonFunctionalTest"` | 2 tests, no failure and no skip; up to date with nothing changed, run again when a stylesheet changes |
| `./gradlew -p build-logic nonfunctionalTest` | 15 tests pass |
| `./gradlew -p build-logic test` | 256 tests pass |
| `./gradlew -p build-logic e2eTest` | 16 tests pass |
| `./gradlew dokkaGeneratePublicationHtml` | passes with no warning, and writes the stylesheet of `docs/dokka/styles/` |

The nested builds of `nonfunctionalTest` and `e2eTest` took Maven Central's artifacts from a mirror. `integrationTest` was
not run: no convention plugin changed.

Both headers in Chromium, at 390 px and 1280 px, in the light and the dark theme: the landing page of the assembled site,
and the reference's index and `bottools-core` pages.

- "SPARTAN" can be read on each, with the outline following the logo's shape.
- Below 900 px the reference's version and its buttons stand on the header's wash: both backgrounds are transparent, where
  they were `rgb(0, 0, 0)` and `rgb(20, 32, 46)`.
- At 390 px the logo's lower edge and its outline are whole.

Contrast of the logo's lettering, letters against the pixels around them:

| Lettering | Without the outline | As built |
|---|---|---|
| "SPARTAN", its ends | 1.0:1 | 2.7:1 to 3.3:1 |
| "SPARTAN", its middle | 1.2:1 to 1.3:1 | 4.0:1 to 4.1:1 |
| "LABORATORIES" | 3.3:1 to 3.8:1 | 1.5:1 to 1.9:1 |

The filter works on everything the element paints, so the glow is brighter too: at its centre, over the header's ink, it is
`rgb(219, 209, 189)` where it was `rgb(183, 177, 164)`.

---

## Deviations

None.
