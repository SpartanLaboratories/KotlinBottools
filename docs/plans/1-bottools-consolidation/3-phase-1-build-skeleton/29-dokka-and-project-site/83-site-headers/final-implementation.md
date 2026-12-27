# The dark headers: the logo's word and the narrow header's second row — as built

## Association

- **Covers:** [SpartanLaboratories/KotlinBottools#83](https://github.com/SpartanLaboratories/KotlinBottools/issues/83) and
  [#85](https://github.com/SpartanLaboratories/KotlinBottools/issues/85).
- **Plan:** [`plan.md`](plan.md).

## Deviations

None.

## Regression test

`HeaderStylesheetNonFunctionalTest`, run with
`./gradlew -p build-logic nonfunctionalTest --tests "*HeaderStylesheetNonFunctionalTest"`.

Before the fix, with the test and its task input in place and both stylesheets unchanged:

```text
HeaderStylesheetNonFunctionalTest > the second row of the reference's header has no background of its own() FAILED
    org.opentest4j.AssertionFailedError at HeaderStylesheetNonFunctionalTest.kt:50

HeaderStylesheetNonFunctionalTest > each rule that paints the logo outlines it in cream() FAILED
    org.opentest4j.AssertionFailedError at HeaderStylesheetNonFunctionalTest.kt:44

2 tests completed, 2 failed
BUILD FAILED
```

The messages: ".library-version keeps the background Dokka gives it below 900px", and, for the logo, "Expected the char
sequence to contain the substring", where the sequence is the `.brand-mark` rule and the substring is
`filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9));`. Each test stops at its first failing rule.

After the fix:

```text
> Task :nonfunctionalTest

BUILD SUCCESSFUL
```

The report counts 2 tests, 0 failures, 0 errors, 0 skipped. Run again with nothing changed, the task is up to date; with only
`.navigation-controls` in the reference's stylesheet altered, it runs, and the second test fails.

## Other checks

- **The rest of `build-logic`'s tests that read what changed**, all passing: the whole `nonfunctionalTest` (15 tests), `test`
  (256) and `e2eTest` (16). `ConfigurationCacheReuseNonFunctionalTest` and the end-to-end tests start nested builds; they
  passed with Maven Central's artifacts taken from a mirror, because Maven Central answered 429 (Too Many Requests) to the
  nested builds that asked it directly. `integrationTest` was not run: no convention plugin changed.
- **The reference.** `./gradlew dokkaGeneratePublicationHtml` succeeds, and the stylesheet it writes is the one in
  `docs/dokka/styles/`.
- **Both headers in Chromium**, at 390 px and 1280 px, in the light and the dark theme: the landing page of the assembled
  site, the reference's index and the page of `bottools-core`.
  - "SPARTAN" can be read on each, with the outline following the logo's shape.
  - At 390 px the reference's version and its buttons stand on the header's wash. Their computed background is transparent;
    before the fix it was `rgb(0, 0, 0)` behind the version and `rgb(20, 32, 46)` behind the buttons.
  - At 390 px the logo's lower edge and its outline are whole.
