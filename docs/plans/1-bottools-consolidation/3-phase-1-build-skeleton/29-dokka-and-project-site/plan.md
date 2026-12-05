# Adopt the organisation's Dokka and project site standard — plan

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#29](https://github.com/SpartanLaboratories/KotlinBottools/issues/29),
  *"Adopt the organization's Dokka and project site standard"*. It is resolved by the change of
  [#3](https://github.com/SpartanLaboratories/KotlinBottools/issues/3), *"Phase 1 — Build skeleton: multi-module build, conventions,
  CI and repository scaffolding"*, whose pull request closes it.
- **Plan of record:** [`../plan.md`](../plan.md). Every file this issue needs is planned there, stage by stage; this document states
  what the issue requires and where that plan meets each requirement, and holds no file-by-file detail of its own.
- **Branch:** `feat/issue-3-build-skeleton`, the branch of #3's change. This document is committed with that change.
- **Status:** planning only.

---

## Requirements

From the issue and its scope as #3 takes it up:

1. A hand-written `website/` landing page, deployed by `pages.yml` at the site root, with the aggregated Dokka output at `/api/`.
2. `pages.yml` fails when the Dokka output is missing, adds `.nojekyll`, and never cancels a deployment in progress. The repository's
   GitHub Pages source is GitHub Actions.
3. Spartan Laboratories branding: the logo in `docs/brand/` and the Dokka stylesheet in `docs/dokka/styles/`, applied in each module's
   Dokka configuration as well as at the root.
4. Each published module's javadoc jar is its Dokka output: `JavadocJar.Dokka("dokkaGeneratePublicationHtml")`.
5. A CI job runs `./gradlew dokkaGeneratePublicationHtml`.

The organisation's standard adds, in its current text:

6. Dokka 2 in its V2 plugin mode, applied in the convention plugin for published modules.
7. One aggregated Dokka publication at the root, each module declared with `dokka(project(":<module>"))`.
8. The Kotlin plugins on the root's plugin classpath with `apply false`.
9. Every Dokka configuration, the root aggregate and each module, sets `failOnWarning`.
10. The workflow grants `contents: read` by default, and `pages: write` and `id-token: write` on the deploy job only.

---

## Current state

- **The standard as read.** [`policy/documentation/dokka.md`](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/dokka.md)
  in `SpartanLaboratories/.github`, last changed 2026-11-13 and read on 2026-11-18. The issue's text links the earlier
  `documentation/dokka.md`, which the standard's current home replaces.
- **Its open issue.** [`SpartanLaboratories/.github#6`](https://github.com/SpartanLaboratories/.github/issues/6), which asks for
  `failOnWarning` on every Dokka configuration, is still open. Its requirement is already in the standard's text (requirement 9 above),
  so nothing here waits on that issue.
- **The repository has none of it.** There is no `website/`, `docs/brand/` or `docs/dokka/`, no GitHub Pages site and no Dokka configuration.
  The single-module build could not run Dokka in CI at all, because its `com.spartanlabs:GeneralTools:1.2.0c` dependency is on no public
  repository. #3's build replaces that build.

---

## Where the plan meets each requirement

| Requirement | Planned in [`../plan.md`](../plan.md) | Checked by |
|---|---|---|
| 1, the landing page and its deployment | [The project site](../plan.md#the-project-site); the `pages.yml` text under [Workflows](../plan.md#workflows) | [S9](../plan.md#s9--the-project-site); [S15](../plan.md#s15--the-landing): the site and `/api/` answer 200 |
| 2, `pages.yml`'s guards, and the GitHub Pages source | [The workflows](../plan.md#the-workflows); P1 in [the repository settings](../plan.md#the-repository-settings) | [S10](../plan.md#s10--the-workflows); S15 reads `.nojekyll` and `api/index.html` in the deployed artifact |
| 3, the branding | [The project site](../plan.md#the-project-site); [the gates](../plan.md#the-documentation-abi-and-static-analysis-gates) (theme per module and at the root) | [S6](../plan.md#s6--modules-and-root-build): the copied files' blob ids; `DokkaConventionIntegrationTest`: a missing theme file fails |
| 4, the javadoc jar | [The gates](../plan.md#the-documentation-abi-and-static-analysis-gates) ("Javadoc jars") | [S8](../plan.md#s8--the-real-build): every published folder holds its `-javadoc.jar` |
| 5, the CI job | the `API docs (Dokka)` job under [The workflows](../plan.md#the-workflows), one of the required checks | S15 |
| 6, 7 and 8, V2 mode, the aggregate and `apply false` | [The gates](../plan.md#the-documentation-abi-and-static-analysis-gates) | `verifyDocsAggregate`, which fails when the aggregate is empty; `DokkaAggregationEndToEndTest` |
| 9, `failOnWarning` | [The gates](../plan.md#the-documentation-abi-and-static-analysis-gates) | `DokkaConventionIntegrationTest`: an undocumented class and a broken KDoc link each fail |
| 10, the workflow's permissions | the `pages.yml` text under [Workflows](../plan.md#workflows) | `WorkflowsAgreementGatingTest`; S10 |

---

## Version control

Rides in #3's change. Its pull request closes this issue with #3 and #33.
