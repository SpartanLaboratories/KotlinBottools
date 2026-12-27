/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 83,
  "slug": "83-site-headers",
  "folder": "docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers",
  "kind": "issue",
  "title": "Site headers",
  "issueTitle": "The word \"SPARTAN\" in the current logo cannot be read on the site's and the API reference's dark headers",
  "function": "The project site shows the Spartan Laboratories logo on two dark headers, the landing page's and the API reference's. The word \"SPARTAN\" in the redrawn logo is navy, so it can hardly be told from either of them. On narrow screens the second row of the API reference's header also stands on two flat blocks, a black one behind the version (#85) and a second one behind the theme and search buttons. This run gives the logo a cream outline in both stylesheets and takes both blocks away, and it closes #85 with #83. The site of MagicBot is to copy the theme it corrects.",
  "status": "building",
  "sized": "2026-12-27T14:41:09Z",
  "parent": null,
  "fixOf": {
    "issue": 29,
    "title": "Adopt the organization's Dokka and project site standard"
  },
  "branch": "fix/issue-83-site-headers",
  "baseline": {
    "ref": "main",
    "sha": "14b0a0eecb8cff15ae8774fa3258577ebc136162",
    "date": "2026-12-27"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "build-and-ci-skeleton",
      "name": "Build and CI skeleton",
      "slot": 7,
      "top": "Build and CI skeleton",
      "status": "built"
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-27T17:16:38Z",
    "updated": "2026-12-27T17:43:12Z",
    "detail": "Document: 7 of 7 stages done; every stage done.",
    "steps": [
      "sizing",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [
      "built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [
      {
        "id": "fix",
        "name": "The header fix and its test",
        "state": "done",
        "rows": [
          "landing-logo",
          "reference-logo",
          "version-row",
          "header-checks",
          "changelog"
        ],
        "started": "2026-12-27T17:04:25Z",
        "finished": "2026-12-27T17:13:49Z",
        "report": "Both headers outline the logo in cream and the reference header's second row stands on the header's wash; the new test failed before the fix and passes after it."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-27T17:43:12Z",
      "note": "7 of 7 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-27T14:41:09Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-27T14:41:09Z",
          "ended": "2026-12-27T14:57:27Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-27T14:41:09Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-27T14:41:09Z"
          },
          "held": true,
          "asked": [
            {
              "text": "Below 900 px, does this change also clear the flat block behind the theme and search buttons of the API reference's header?",
              "options": [
                "a. Add .navigation-controls { background: transparent; } beside the version rule, with a third assertion in the test",
                "b. Keep to the rules the two issues name, and record the block as a known gap"
              ],
              "answer": "a. The change also clears the block behind the buttons, with an assertion for it in the test",
              "asked": "2026-12-27T14:57:27Z",
              "answered": "2026-12-27T16:59:28Z"
            }
          ]
        },
        {
          "since": "2026-12-27T16:59:28Z",
          "ended": "2026-12-27T17:02:08Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-27T16:59:28Z"
          },
          "detail": "The change also clears the flat block behind the theme and search buttons.",
          "plan": {
            "state": "writing",
            "since": "2026-12-27T14:41:09Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-27T17:02:08Z",
          "ended": "2026-12-27T17:04:25Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-27T17:02:08Z"
          },
          "detail": "The plan gives the logo a cream outline on both headers and clears the flat blocks in the reference header's second row, held by one nonfunctional test.",
          "branch": "fix/issue-83-site-headers"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-27T17:04:25Z",
          "ended": "2026-12-27T17:14:00Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T17:13:49Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "Both headers outline the logo in cream and the reference header's second row stands on the header's wash; the new test failed before the fix and passes after it.",
          "stages": [
            {
              "id": "fix",
              "name": "The header fix and its test",
              "state": "done",
              "rows": [
                "landing-logo",
                "reference-logo",
                "version-row",
                "header-checks",
                "changelog"
              ],
              "started": "2026-12-27T17:04:25Z",
              "finished": "2026-12-27T17:13:49Z",
              "report": "Both headers outline the logo in cream and the reference header's second row stands on the header's wash; the new test failed before the fix and passes after it."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-27T17:14:00Z",
          "ended": "2026-12-27T17:16:38Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T17:14:00Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "date": "2026-12-27",
              "at": "2026-12-27T17:16:38Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              }
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "approved",
        "date": "2026-12-27",
        "at": "2026-12-27T17:16:38Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        }
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "asked": [
      {
        "step": "plan",
        "text": "Below 900 px, does this change also clear the flat block behind the theme and search buttons of the API reference's header?",
        "options": [
          "a. Add .navigation-controls { background: transparent; } beside the version rule, with a third assertion in the test",
          "b. Keep to the rules the two issues name, and record the block as a known gap"
        ],
        "answer": "a. The change also clears the block behind the buttons, with an assertion for it in the test",
        "asked": "2026-12-27T14:57:27Z",
        "answered": "2026-12-27T16:59:28Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-27T14:57:27Z",
        "ended": "2026-12-27T16:59:28Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-27T17:17:21Z",
          "finished": "2026-12-27T17:21:21Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-27T17:21:21Z",
          "finished": "2026-12-27T17:27:18Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-27T17:27:18Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-27T17:27:18Z",
          "finished": "2026-12-27T17:32:07Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-27T17:32:07Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-27T17:32:55Z",
          "finished": "2026-12-27T17:40:02Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-27T17:40:02Z",
          "finished": "2026-12-27T17:43:12Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap read from the two issues and the stylesheets",
      "date": "2026-12-27",
      "note": "no research: written from #83 and #85, the two stylesheets at the baseline, and the styles that Dokka 2.3.0 ships"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "in this fix's own plan: where the outline is put, and whether the block behind the buttons goes too; the other parts had one course each"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "one change in one stage: the two stylesheets, their nonfunctional test and its inputs, and the changelog"
    }
  ],
  "trail": [
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (Whether the change also covers the flat block behind the reference header's theme and search buttons below 900 px)"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Branch `fix/issue-83-site-headers` cut; implementation starts at fix"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Implementation done (1 stage); Quality Review next"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: approved"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "landing-logo",
      "group": "Code",
      "name": "The logo in the landing page's header",
      "system": "build-and-ci-skeleton",
      "where": "`website/assets/styles.css`: `.brand-mark`",
      "gap": {
        "kind": "bug",
        "summary": "The word \"SPARTAN\" cannot be read in the landing page's header. The word is navy and the header is dark in both colour schemes. The rule puts only a round glow behind the logo, which fades out at its sides, and the word reaches past it on the left and on the right.",
        "evidence": [
          "`website/assets/styles.css:144` — the logo's rule: a glow as its background, and no outline",
          "`website/assets/styles.css:68` — the glow is a circle that is transparent at the logo's edge",
          "`website/assets/styles.css:132` — the header's dark background, the same in both colour schemes",
          "`docs/brand/spartan-laboratories-logo.png` — the redrawn logo, in the repository since `20fd0cd`: its word is navy and spans nearly its whole width",
          "#83 — measured on another site with the same logo and glow, the letters have a contrast of about 1.0 to 1.3 there"
        ],
        "source": "#83; the roadmap of #94, §10.1",
        "link": "../../../../94-bottools-and-magicbot/architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "website/assets/styles.css"
        ],
        "statements": [
          {
            "text": "`.brand-mark` was given the cream outline as planned. In Chromium at 390 px and 1280 px, in both themes, \"SPARTAN\" can be read on the landing page's header.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance-and-measurements",
            "excerpt": {
              "ref": "final-implementation.md#acceptance-and-measurements",
              "heading": "Acceptance and measurements",
              "paragraph": "Every requirement of the plan is met.",
              "hash": "19e19f843e1c"
            }
          },
          {
            "text": "The logo file and the glow's declaration were left as they were.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`.brand-mark` in `website/assets/styles.css` gives the logo a cream outline with `filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9))`.",
            "ref": "plan.md#the-landing-page",
            "excerpt": {
              "ref": "plan.md#the-landing-page",
              "heading": "The landing page",
              "paragraph": "In `website/assets/styles.css`, `.brand-mark` gains the declaration below, and the comment above it (`:143`) says that the outline keeps the navy lettering legible.",
              "hash": "6336ae985a16"
            }
          },
          {
            "text": "The logo file and the glow's declaration are not changed.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The shared Dokka theme of SpartanLabsBuildFramework (#22), which is to replace this copy: the same outline is a change in that repository. · The logo file, the glow and the header colours. · Below 900 px the top 1.4 px of the logo's drawing lie above the page's edge, because the 56 px logo is centred in a 52 px row. Neither issue covers it; it is a follow-up.",
              "hash": "c9c081003d03"
            }
          }
        ],
        "defense": "A bug fix of one declaration. The glow is a circle that ends at the logo's nearest side, and the redrawn logo fills its square, so the ends of the word lie on the bare dark header. An outline follows the drawing itself and needs no new image. The filter also brightens the glow, which the plan accepts.",
        "steps": [
          {
            "id": "outline",
            "what": "Add the outline to `.brand-mark`, and say in the comment above it that the outline keeps the navy lettering legible.",
            "files": [
              "website/assets/styles.css"
            ],
            "check": "`./gradlew -p build-logic nonfunctionalTest --tests \"*HeaderStylesheetNonFunctionalTest\"`",
            "link": "plan.md#the-landing-page"
          }
        ],
        "tests": [
          "nonfunctional — `HeaderStylesheetNonFunctionalTest`: each rule that paints the logo outlines it in cream",
          "by eye — the assembled site in a browser, at 390 px and at a desktop width"
        ],
        "risks": [
          "The contrast of \"SPARTAN\" rises from between about 1.0:1 and 1.3:1 to between 2.7:1 and 4.1:1, while \"LABORATORIES\", the smallest lettering, falls from 3.3:1 or more to between 1.5:1 and 1.9:1",
          "The glow brightens too, since the filter works on everything the element paints"
        ],
        "source": "plan.md, Root cause, The landing page and Risks",
        "link": "plan.md#the-landing-page"
      },
      "options": [
        {
          "id": "drop-shadow-on-the-element-that-paints-t",
          "name": "Drop-shadow on the element that paints the logo",
          "verdict": "accepted",
          "signature": "filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9));",
          "link": "plan.md#the-landing-page",
          "summary": "One `filter` declaration on `.brand-mark` draws a cream outline that follows the logo's shape, so it reaches the ends of the word, which stand outside the round glow.",
          "source": "plan.md, The landing page"
        },
        {
          "id": "glow-on-another-element-and-the-filter-o",
          "name": "Glow on another element and the filter on the logo alone",
          "why": "It needs the glow moved in both headers, and the word can be read with the glow filtered too.",
          "verdict": "declined",
          "link": "plan.md#risks",
          "summary": "The glow would keep its brightness, since the filter would work on the logo and nothing else.",
          "source": "plan.md, Risks"
        }
      ]
    },
    {
      "id": "reference-logo",
      "group": "Code",
      "name": "The logo in the API reference's header",
      "system": "build-and-ci-skeleton",
      "where": "`docs/dokka/styles/dokka-styles.css`: `.library-name--link:before`",
      "gap": {
        "kind": "bug",
        "summary": "The word \"SPARTAN\" cannot be read in the API reference's header either. The Dokka theme draws the same logo over the same glow, on a header that is always dark. Its comment says the glow keeps the navy lettering legible, which does not hold for the redrawn logo.",
        "evidence": [
          "`docs/dokka/styles/dokka-styles.css:228` — the logo's rule: the logo and the glow as two backgrounds, and no outline",
          "`docs/dokka/styles/dokka-styles.css:208` — the glow, transparent at the logo's edge, and again at line 216 for the dark scheme",
          "`docs/dokka/styles/dokka-styles.css:201` — the comment that the glow keeps the lettering legible",
          "`build.gradle.kts:32` — the aggregated reference takes this stylesheet, and each published module's pages take it at `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:88`"
        ],
        "source": "#83; the roadmap of #94, §10.1",
        "link": "../../../../94-bottools-and-magicbot/architecture.md#101-the-units-in-order"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "docs/dokka/styles/dokka-styles.css"
        ],
        "statements": [
          {
            "text": "The `.library-name--link:before` rule that paints the logo was given the same outline. In Chromium the word can be read on the reference's index and on a module's page, and at 390 px the logo's lower edge is whole.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance-and-measurements",
            "excerpt": {
              "ref": "final-implementation.md#acceptance-and-measurements",
              "heading": "Acceptance and measurements",
              "paragraph": "Every requirement of the plan is met.",
              "hash": "19e19f843e1c"
            }
          },
          {
            "text": "The rule of the same selector that sizes the logo was left as it was.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The `.library-name--link:before` rule that paints the logo takes the same outline.",
            "ref": "plan.md#the-api-reference",
            "excerpt": {
              "ref": "plan.md#the-api-reference",
              "heading": "The API reference",
              "paragraph": "All in `docs/dokka/styles/dokka-styles.css`.",
              "hash": "0078021c030e"
            }
          },
          {
            "text": "The rule of the same selector that sizes the logo is left as it is.",
            "ref": "plan.md#the-api-reference",
            "excerpt": {
              "ref": "plan.md#the-api-reference",
              "heading": "The API reference",
              "paragraph": "All in `docs/dokka/styles/dokka-styles.css`.",
              "hash": "0078021c030e"
            }
          }
        ],
        "defense": "The same bug and the same correction as on the landing page. The theme has two rules with this selector, one that sizes the logo and one that paints it, and the outline belongs with the painting. The two comments that credit the glow with keeping the lettering legible name the outline from now on.",
        "steps": [
          {
            "id": "outline",
            "what": "Add the outline to the `.library-name--link:before` rule that paints the logo, and name it in the comment above the rule and in the backgrounds region's line on the logo.",
            "files": [
              "docs/dokka/styles/dokka-styles.css"
            ],
            "check": "`./gradlew -p build-logic nonfunctionalTest --tests \"*HeaderStylesheetNonFunctionalTest\"`",
            "link": "plan.md#the-api-reference"
          }
        ],
        "tests": [
          "nonfunctional — `HeaderStylesheetNonFunctionalTest`: each rule that paints the logo outlines it in cream",
          "by eye — the generated API reference in a browser, at 390 px and at a desktop width"
        ],
        "risks": [
          "The contrast of the two words and the glow's brightness change as they do on the landing page",
          "At a phone's width the logo reaches 2 px into the version row; it is painted above that row, so its lower edge and outline are whole"
        ],
        "source": "plan.md, Root cause, The API reference and Risks",
        "link": "plan.md#the-api-reference"
      },
      "options": [
        {
          "id": "drop-shadow-on-the-pseudo-element-that-p",
          "name": "Drop-shadow on the pseudo-element that paints the logo",
          "verdict": "accepted",
          "signature": "filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9));",
          "link": "plan.md#the-api-reference",
          "summary": "The landing page's declaration, word for word, in the rule that paints the logo and its glow, so both headers show the same outline.",
          "source": "plan.md, The API reference"
        },
        {
          "id": "glow-on-another-element-and-the-filter-o",
          "name": "Glow on another element and the filter on the logo alone",
          "why": "It needs the glow moved in both headers, and the word can be read with the glow filtered too.",
          "verdict": "declined",
          "link": "plan.md#risks",
          "summary": "The glow would keep its brightness, since the filter would work on the logo and nothing else.",
          "source": "plan.md, Risks"
        }
      ]
    },
    {
      "id": "version-row",
      "group": "Code",
      "name": "The version row on narrow screens",
      "system": "build-and-ci-skeleton",
      "where": "`docs/dokka/styles/dokka-styles.css`: `.library-version` and `.navigation-controls`",
      "gap": {
        "kind": "bug",
        "summary": "On narrow screens two flat blocks stand in the API reference's navy header. Below 900 pixels Dokka moves the version and the theme and search buttons to a second row, and paints the version's part black and the buttons' part in the page's text colour. The theme has no rule for either, so Dokka's own colours stand.",
        "evidence": [
          "`docs/dokka/styles/dokka-styles.css` — no rule names `.library-version` or `.navigation-controls`",
          "`settings.gradle.kts:8` — Dokka 2.3.0, whose `ui-kit.min.css` gives `.library-version` the background `var(--color-b100)`, black, up to 899 pixels",
          "the same `ui-kit.min.css` — `.navigation-controls` gets the background `var(--color-text)`, which `docs/dokka/styles/dokka-styles.css:39` sets to `#14202e`",
          "#85 — read from Dokka's stylesheet, and not looked at in this repository's own pages"
        ],
        "source": "#85; the roadmap of #94, §10.4",
        "link": "../../../../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "docs/dokka/styles/dokka-styles.css"
        ],
        "statements": [
          {
            "text": "`.library-version` was given a transparent background. At 390 px the version stands on the header's wash, where it stood on black.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance-and-measurements",
            "excerpt": {
              "ref": "final-implementation.md#acceptance-and-measurements",
              "heading": "Acceptance and measurements",
              "paragraph": "Every requirement of the plan is met.",
              "hash": "19e19f843e1c"
            }
          },
          {
            "text": "`.navigation-controls` was given a transparent background. At 390 px the theme and search buttons stand on the header's wash, where they stood on a flat block of the page's text colour.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance-and-measurements",
            "excerpt": {
              "ref": "final-implementation.md#acceptance-and-measurements",
              "heading": "Acceptance and measurements",
              "paragraph": "Every requirement of the plan is met.",
              "hash": "19e19f843e1c"
            }
          },
          {
            "text": "Both rules were placed after `.library-name--link:hover`, outside any media query.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`.library-version` gets `background: transparent`, so the header shows through behind the version below 900 px.",
            "ref": "plan.md#the-api-reference",
            "excerpt": {
              "ref": "plan.md#the-api-reference",
              "heading": "The API reference",
              "paragraph": "All in `docs/dokka/styles/dokka-styles.css`.",
              "hash": "0078021c030e"
            }
          },
          {
            "text": "`.navigation-controls` gets `background: transparent`, so the header shows through behind the theme and search buttons below 900 px.",
            "ref": "plan.md#the-api-reference",
            "excerpt": {
              "ref": "plan.md#the-api-reference",
              "heading": "The API reference",
              "paragraph": "All in `docs/dokka/styles/dokka-styles.css`.",
              "hash": "0078021c030e"
            }
          },
          {
            "text": "Both rules stand outside any media query, since from 900 px up neither element has a background.",
            "ref": "plan.md#the-api-reference",
            "excerpt": {
              "ref": "plan.md#the-api-reference",
              "heading": "The API reference",
              "paragraph": "All in `docs/dokka/styles/dokka-styles.css`.",
              "hash": "0078021c030e"
            }
          }
        ],
        "defense": "A bug fix of two short rules. Dokka paints each element of the second row with a rule of its own, so each needs its answer here. The new rules have the same specificity as Dokka's and this stylesheet is linked after them, so they win without a media query.",
        "steps": [
          {
            "id": "rules",
            "what": "Add a rule for `.library-version` and one for `.navigation-controls` after `.library-name--link:hover`, each with a comment on what Dokka paints there.",
            "files": [
              "docs/dokka/styles/dokka-styles.css"
            ],
            "check": "`./gradlew -p build-logic nonfunctionalTest --tests \"*HeaderStylesheetNonFunctionalTest\"`",
            "link": "plan.md#the-api-reference"
          }
        ],
        "tests": [
          "nonfunctional — `HeaderStylesheetNonFunctionalTest`: the second row of the reference's header has no background of its own",
          "by eye — the generated API reference in a browser at 390 px"
        ],
        "risks": [],
        "source": "plan.md, Root cause and The API reference",
        "link": "plan.md#the-api-reference"
      },
      "options": [
        {
          "id": "clear-the-blocks-behind-both-the-version",
          "name": "Clear the blocks behind both the version and the buttons",
          "verdict": "accepted",
          "link": "plan.md#the-api-reference",
          "summary": "Two rules, one for each element of the header's second row, so the whole row shows the header's own wash.",
          "source": "plan.md, The API reference"
        },
        {
          "id": "clear-the-block-behind-the-version-alone",
          "name": "Clear the block behind the version alone",
          "why": "It leaves the buttons on a flat block that stands out against the header.",
          "verdict": "declined",
          "link": "plan.md#the-api-reference",
          "summary": "The one rule that #85 proposes.",
          "source": "#85; plan.md, The API reference"
        }
      ]
    },
    {
      "id": "header-checks",
      "group": "Tests",
      "name": "The check of the two headers, a phone's width included",
      "system": "build-and-ci-skeleton",
      "where": "the built site and API reference · `build-logic` tests",
      "gap": {
        "kind": "missing",
        "summary": "Nothing checks how the two headers look. The tests hold that the theme's files are published and that the pages are well formed, and none reads a style. Both issues ask for a look at the logo's lower edge at a phone's width, where the logo is taller than the header's first row.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DokkaConventionIntegrationTest.kt:112` — the stylesheet and the logo are in the publication, and nothing more is asked of them",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt:25` — the landing page's language, headings, names and links, and no colour",
          "`docs/dokka/styles/dokka-styles.css:64` — the logo is 56 pixels high, and below 900 pixels Dokka 2.3.0 gives the row that holds it 52"
        ],
        "source": "#83 and #85"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt",
          "build-logic/build.gradle.kts"
        ],
        "statements": [
          {
            "text": "`HeaderStylesheetNonFunctionalTest` was added with a case for the logo's outline in both stylesheets. It failed before the fix and passes after it.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "Nonfunctional set: `HeaderStylesheetNonFunctionalTest` in `build-logic`, with the cases `each rule that paints the logo outlines it in cream` and `the second row of the reference's header has no background of its own`. A comment in the first says how it tells the logo's two rules in the reference apart. · Its inputs: `nonfunctionalTest` takes both stylesheets as task inputs, and its description names them.",
              "hash": "9c50097e335a"
            }
          },
          {
            "text": "Its second case checks that `.library-version` has a transparent background. It failed on that rule before the fix and passes after it.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "Nonfunctional set: `HeaderStylesheetNonFunctionalTest` in `build-logic`, with the cases `each rule that paints the logo outlines it in cream` and `the second row of the reference's header has no background of its own`. A comment in the first says how it tells the logo's two rules in the reference apart. · Its inputs: `nonfunctionalTest` takes both stylesheets as task inputs, and its description names them.",
              "hash": "9c50097e335a"
            }
          },
          {
            "text": "The same case checks `.navigation-controls` too. With that rule alone altered after the fix, the case failed.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "Nonfunctional set: `HeaderStylesheetNonFunctionalTest` in `build-logic`, with the cases `each rule that paints the logo outlines it in cream` and `the second row of the reference's header has no background of its own`. A comment in the first says how it tells the logo's two rules in the reference apart. · Its inputs: `nonfunctionalTest` takes both stylesheets as task inputs, and its description names them.",
              "hash": "9c50097e335a"
            }
          },
          {
            "text": "Both stylesheets were made inputs of the `nonfunctionalTest` task: with nothing changed it is up to date, and after an edit to the reference's stylesheet it ran again.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "Nonfunctional set: `HeaderStylesheetNonFunctionalTest` in `build-logic`, with the cases `each rule that paints the logo outlines it in cream` and `the second row of the reference's header has no background of its own`. A comment in the first says how it tells the logo's two rules in the reference apart. · Its inputs: `nonfunctionalTest` takes both stylesheets as task inputs, and its description names them.",
              "hash": "9c50097e335a"
            }
          },
          {
            "text": "Both headers were looked at in Chromium at 390 px and 1280 px, in the light and the dark theme.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance-and-measurements",
            "excerpt": {
              "ref": "final-implementation.md#acceptance-and-measurements",
              "heading": "Acceptance and measurements",
              "paragraph": "Every requirement of the plan is met.",
              "hash": "19e19f843e1c"
            }
          }
        ]
      },
      "options": [
        {
          "id": "stylesheet-test-and-a-look",
          "name": "A test of the declarations in the two stylesheets, and a look at both headers in a browser",
          "verdict": "accepted",
          "chosen": true,
          "summary": "One nonfunctional test class reads both stylesheets and holds the outline and the two transparent backgrounds. What they look like is checked by eye.",
          "why": "The test keeps a later edit from dropping a declaration, and it says nothing of the look, so both headers are also opened in a browser.",
          "source": "plan.md, Regression test",
          "link": "plan.md#regression-test"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A nonfunctional test fails unless the rule of each stylesheet that paints the logo declares the outline.",
            "ref": "plan.md#regression-test",
            "excerpt": {
              "ref": "plan.md#regression-test",
              "heading": "Regression test",
              "paragraph": "Set: nonfunctional (accessibility). Package: `com.spartanlabs.testing.nonfunctional.bottools.buildlogic`. New file: `build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt`. It reads the two stylesheets, `site` and `reference`, with `ModuleSource.rootFile`, without their carriage returns.",
              "hash": "23e0bd315c6c"
            }
          },
          {
            "text": "The same test class fails unless the API reference's `.library-version` rule sets a transparent background.",
            "ref": "plan.md#regression-test",
            "excerpt": {
              "ref": "plan.md#regression-test",
              "heading": "Regression test",
              "paragraph": "Set: nonfunctional (accessibility). Package: `com.spartanlabs.testing.nonfunctional.bottools.buildlogic`. New file: `build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt`. It reads the two stylesheets, `site` and `reference`, with `ModuleSource.rootFile`, without their carriage returns.",
              "hash": "23e0bd315c6c"
            }
          },
          {
            "text": "The same test class fails unless the API reference's `.navigation-controls` rule sets a transparent background.",
            "ref": "plan.md#regression-test",
            "excerpt": {
              "ref": "plan.md#regression-test",
              "heading": "Regression test",
              "paragraph": "Set: nonfunctional (accessibility). Package: `com.spartanlabs.testing.nonfunctional.bottools.buildlogic`. New file: `build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt`. It reads the two stylesheets, `site` and `reference`, with `ModuleSource.rootFile`, without their carriage returns.",
              "hash": "23e0bd315c6c"
            }
          },
          {
            "text": "The `nonfunctionalTest` task takes both stylesheets as inputs, so an edit to either runs the test again.",
            "ref": "plan.md#regression-test",
            "excerpt": {
              "ref": "plan.md#regression-test",
              "heading": "Regression test",
              "paragraph": "Set: nonfunctional (accessibility). Package: `com.spartanlabs.testing.nonfunctional.bottools.buildlogic`. New file: `build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt`. It reads the two stylesheets, `site` and `reference`, with `ModuleSource.rootFile`, without their carriage returns.",
              "hash": "23e0bd315c6c"
            }
          },
          {
            "text": "Both headers are also looked at in a browser, at a phone's width and at a desktop width.",
            "ref": "plan.md#regression-test",
            "excerpt": {
              "ref": "plan.md#regression-test",
              "heading": "Regression test",
              "paragraph": "Set: nonfunctional (accessibility). Package: `com.spartanlabs.testing.nonfunctional.bottools.buildlogic`. New file: `build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt`. It reads the two stylesheets, `site` and `reference`, with `ModuleSource.rootFile`, without their carriage returns.",
              "hash": "23e0bd315c6c"
            }
          }
        ],
        "defense": "Both test cases fail on the stylesheets as they are, so they show the defects as well as their correction. The set is nonfunctional because legible lettering is a matter of accessibility, where the landing page's own checks already stand. Without the new inputs, an edit to a stylesheet alone would leave the test task up to date and the test unrun.",
        "steps": [
          {
            "id": "test",
            "what": "Add `HeaderStylesheetNonFunctionalTest` with its two cases, and list the two behaviours in the KDoc of the class.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt"
            ],
            "check": "`./gradlew -p build-logic nonfunctionalTest --tests \"*HeaderStylesheetNonFunctionalTest\"`",
            "link": "plan.md#regression-test"
          },
          {
            "id": "inputs",
            "what": "Declare the two stylesheets as inputs of the `nonfunctionalTest` task, and name them in its description and in the comment above its inputs.",
            "files": [
              "build-logic/build.gradle.kts"
            ],
            "check": "`./gradlew -p build-logic nonfunctionalTest`",
            "link": "plan.md#regression-test"
          },
          {
            "id": "look",
            "what": "Open the assembled site and the generated API reference in a browser, at 390 px and at a desktop width.",
            "check": "by eye, on the reference that `./gradlew dokkaGeneratePublicationHtml` writes and the site assembled as `website/README.md` says",
            "link": "plan.md#regression-test"
          }
        ],
        "tests": [
          "nonfunctional — `HeaderStylesheetNonFunctionalTest` (new): two cases, the logo's outline in both stylesheets and the second row's two backgrounds"
        ],
        "risks": [
          "The test holds the declarations and not what they look like",
          "The change that replaces this copy with the shared theme moves or removes the test"
        ],
        "source": "plan.md, Regression test and Risks",
        "link": "plan.md#regression-test"
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog",
      "system": "build-and-ci-skeleton",
      "where": "`CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The changelog tells of the redrawn logo and not of the two corrections. The library stands at `1.0.0-SNAPSHOT` with nothing released, and the roadmap leaves it at that version for this change.",
        "evidence": [
          "`CHANGELOG.md:133` — the redrawn logo, under `Changed`",
          "`CHANGELOG.md:139` — `Fixed`, whose one entry is the list codec's",
          "`docs/plans/94-bottools-and-magicbot/architecture.md:885` — no version moves for #83"
        ],
        "source": "the roadmap of #94, §10.5",
        "link": "../../../../94-bottools-and-magicbot/architecture.md#105-the-releases-and-what-waits-for-each"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CHANGELOG.md"
        ],
        "statements": [
          {
            "text": "`CHANGELOG.md` was given the two entries under `## [Unreleased]`, `### Fixed`, one for the logo and one for the second row.",
            "state": "as-planned"
          },
          {
            "text": "The version was left at `1.0.0-SNAPSHOT`, with nothing released.",
            "state": "as-planned"
          }
        ]
      },
      "options": [
        {
          "id": "two-fixed-entries",
          "name": "Two entries under `Fixed`, the README and the version kept",
          "verdict": "accepted",
          "chosen": true,
          "summary": "One entry for the logo's outline on both headers, and one for the flat blocks in the API reference's header.",
          "why": "Readers of the site and of the API reference see both corrections, so the changelog tells of them. Nothing the README says changes, and nothing is released.",
          "source": "plan.md, The changelog",
          "link": "plan.md#the-changelog"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` records both fixes under `## [Unreleased]`, `### Fixed`.",
            "ref": "plan.md#the-changelog",
            "excerpt": {
              "ref": "plan.md#the-changelog",
              "heading": "The changelog",
              "paragraph": "`CHANGELOG.md` gains two entries under `## [Unreleased]`, `### Fixed`:",
              "hash": "8f3d47284e51"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT` and nothing is released.",
            "ref": "plan.md#version-control",
            "excerpt": {
              "ref": "plan.md#version-control",
              "heading": "Version control",
              "paragraph": "Branch `fix/issue-83-site-headers`. One `fix(site):` change: the two stylesheets, the test and its input, the CHANGELOG entries and this plan. It closes #83 and #85. No version bump.",
              "hash": "0fce90873030"
            }
          }
        ],
        "defense": "The two corrections touch different pages, so each has its own entry. The site and the API reference are published again when the change lands on `main`, with no release of the library.",
        "steps": [
          {
            "id": "entries",
            "what": "Add the two entries to the `Fixed` section under `[Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#the-changelog"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, The changelog and Version control",
        "link": "plan.md#the-changelog"
      }
    },
    {
      "id": "shared-theme",
      "group": "Left for later",
      "name": "The organization's shared Dokka theme",
      "system": "build-and-ci-skeleton",
      "where": "`docs/dokka/styles/dokka-styles.css`, this repository's own copy",
      "gap": {
        "kind": "debt",
        "summary": "This repository keeps its own copy of the Dokka theme, so a defect in it is corrected here and in every other copy. A theme shipped with the organization's build framework is to replace the copy later. The same correction of the logo is needed there.",
        "evidence": [
          "`docs/dokka/styles/dokka-styles.css:1` — the copy, made for the API reference of BotTools",
          "SpartanLaboratories/SpartanLabsBuildFramework#22 — the shared theme, still open",
          "#83 — it names the shared theme as what replaces this copy later"
        ],
        "source": "#83"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Left to SpartanLaboratories/SpartanLabsBuildFramework#22, still open. Before the shared theme replaces this copy, it has to carry the logo's outline and both transparent rules."
      },
      "options": [
        {
          "id": "leave-it-to-its-own-repository",
          "name": "Leave the shared theme to its own repository",
          "verdict": "accepted",
          "chosen": true,
          "summary": "This change corrects this repository's copy alone. The shared theme takes the same outline where it is kept.",
          "why": "The shared theme lives in SpartanLabsBuildFramework, so its correction is a change there.",
          "source": "plan.md, Non-goals",
          "link": "plan.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The shared Dokka theme of SpartanLabsBuildFramework, which is to replace this copy, takes the outline as a change in its own repository.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The shared Dokka theme of SpartanLabsBuildFramework (#22), which is to replace this copy: the same outline is a change in that repository. · The logo file, the glow and the header colours. · Below 900 px the top 1.4 px of the logo's drawing lie above the page's edge, because the 56 px logo is centred in a 52 px row. Neither issue covers it; it is a follow-up.",
              "hash": "c9c081003d03"
            }
          }
        ],
        "defense": "The copy is what the site publishes today, so it is corrected now and does not wait for the shared theme. The declarations stand in the stylesheets themselves and nothing in the build adds them, so a site that copies the theme from here takes them with it.",
        "steps": [],
        "tests": [],
        "risks": [
          "When the shared theme replaces this copy, it needs the same outline, and the test of this copy moves or goes"
        ],
        "source": "plan.md, Non-goals and Risks",
        "link": "plan.md#non-goals"
      }
    },
    {
      "id": "logo-top-edge",
      "group": "Left for later",
      "name": "The logo's upper edge on narrow screens",
      "system": "build-and-ci-skeleton",
      "where": "`docs/dokka/styles/dokka-styles.css`: `--dokka-logo-height`",
      "gap": {
        "kind": "bug",
        "summary": "Below 900 pixels the top of the logo is cut off in the API reference's header. The 56 px logo is centred in a row of 52 px, so the top 1.4 px of its drawing lie above the page's edge. Neither #83 nor #85 covers it.",
        "evidence": [
          "`docs/dokka/styles/dokka-styles.css:64` — the logo is 56 pixels high",
          "`settings.gradle.kts:8` — Dokka 2.3.0, whose `ui-kit.min.css` gives the row that holds the logo 52 pixels",
          "`plan.md`, Non-goals — the 1.4 px of the drawing above the page's edge"
        ],
        "source": "plan.md, Non-goals",
        "link": "plan.md#non-goals"
      },
      "options": [
        {
          "id": "leave-it-as-a-follow-up",
          "name": "Leave it as a follow-up",
          "verdict": "accepted",
          "chosen": true,
          "why": "Neither of the two issues covers it, and neither correction depends on it.",
          "source": "plan.md, Non-goals",
          "link": "plan.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The logo's upper edge on narrow screens stays as it is, and is a follow-up.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The shared Dokka theme of SpartanLabsBuildFramework (#22), which is to replace this copy: the same outline is a change in that repository. · The logo file, the glow and the header colours. · Below 900 px the top 1.4 px of the logo's drawing lie above the page's edge, because the 56 px logo is centred in a 52 px row. Neither issue covers it; it is a follow-up.",
              "hash": "c9c081003d03"
            }
          }
        ],
        "defense": "The cut takes a little over one pixel of the drawing and is there without this change. The change keeps to the lettering and the second row, which the two issues name.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md, Non-goals",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #104, together with the version's text, which starts at the screen's left edge on the header's second row."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "A bug fix of the look of two headers, with no change to the public API. The site and the API reference are published again when it lands. No library version moves and nothing is released.",
    "none": null,
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "no module has been released: the corrected API pages reach consumers in the javadoc jars of the first release"
    },
    "downstream": [
      {
        "who": "Readers of the project site and the API reference",
        "kind": "consumer",
        "system": null,
        "effect": "behaviour",
        "summary": "The logo has a cream outline on both headers and its glow is brighter. Below 900 px the API reference's header shows no flat blocks.",
        "link": "plan.md#requirements"
      },
      {
        "who": "The modules' javadoc jars",
        "kind": "artifact",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "Each published module's own API pages take the same stylesheet, so they show the same header.",
        "link": "plan.md#the-api-reference"
      },
      {
        "who": "MagicBot's site",
        "kind": "repository",
        "system": null,
        "effect": "behaviour",
        "summary": "It is to take its theme from here, and the corrections come with it: they stand in the stylesheets themselves.",
        "link": "plan.md#risks"
      }
    ],
    "adaptation": [],
    "api": [],
    "conversion": [],
    "source": "plan.md, Requirements, Risks and Version control",
    "link": "plan.md#risks"
  },
  "tests": {
    "updated": "2026-12-27T17:16:38Z",
    "added": [
      {
        "class": "HeaderStylesheetNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/HeaderStylesheetNonFunctionalTest.kt",
        "tests": 2,
        "rows": [
          "landing-logo",
          "reference-logo",
          "version-row",
          "header-checks"
        ],
        "stage": "fix",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T17:16:38Z"
        }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "ProjectSiteAccessibilityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T17:16:38Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "bottools-core": {
          "gating": {
            "classes": 12
          },
          "component": {
            "classes": 60
          },
          "integration": {
            "classes": 5
          },
          "deterministic": {
            "classes": 24
          },
          "nonfunctional": {
            "classes": 8
          }
        },
        "bottools-data-sqlite": {
          "integration": {
            "classes": 2
          }
        },
        "bottools-stats": {
          "integration": {
            "classes": 1
          }
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 104,
      "title": "Below 900 px the API reference's header cuts the logo's top edge and starts the version at the screen's edge",
      "note": "filed from this work: both faults of the narrow header's layout were there before the fix"
    },
    {
      "issue": 22,
      "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
      "title": "The organization's Dokka theme shipped with the framework",
      "note": "the theme that is to replace this repository's copy: it has to carry the outline and both transparent rules, and the change that replaces the copy moves or removes `HeaderStylesheetNonFunctionalTest`"
    }
  ],
  "documents": [
    {
      "label": "Issue #83",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/83",
      "note": "the logo's word on the two dark headers, and the fix it proposes"
    },
    {
      "label": "Issue #85",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/85",
      "note": "the version row of the API reference's header, which the same change closes"
    },
    {
      "label": "Consequences of Phase 1",
      "path": "../../consequences.md#5-known-gaps",
      "note": "this fix's known gaps (§5) and follow-ups (§6)"
    },
    {
      "label": "The order of the work",
      "path": "../../../../94-bottools-and-magicbot/architecture.md#101-the-units-in-order",
      "note": "this fix is unit 5 of the roadmap of #94; `magicbot-site` takes its theme from here"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The board opened as a sub-issue of #29, read from the folder it sits in, and showed its plan as a check of #29's plan. GitHub gives #83 no parent, and #29 is closed: the board now says that #83 is a fix to #29's work, and that its plan is being written since the run started. Checked against both issues on GitHub.",
        "when": "2026-12-27"
      },
      {
        "what": "The function and the Gap of the version row said that Dokka paints the header's whole second row black. Its stylesheet paints only the version's part black, and the part with the theme and search buttons in the page's text colour: both texts, and the Row's place, now name the two blocks. Checked against the `ui-kit.min.css` of Dokka 2.3.0.",
        "when": "2026-12-27"
      },
      {
        "what": "The as-built statements of four Rows named two sections of `final-implementation.md`, \"Regression test\" and \"Other checks\", that its rewrite at the Document step replaced. They now name \"The tests\" and \"Acceptance and measurements\", which hold the same facts; no statement's words changed.",
        "when": "2026-12-27"
      }
    ]
  },
  "issueBoards": {
    "1": "../../../dashboard.html",
    "3": "../../dashboard.html",
    "94": "../../../../94-bottools-and-magicbot/dashboard.html"
  },
  "links": {
    "workBoard": "../../../../index.html",
    "repoBoard": "../../../../../dashboards/index.html"
  }
}
);
