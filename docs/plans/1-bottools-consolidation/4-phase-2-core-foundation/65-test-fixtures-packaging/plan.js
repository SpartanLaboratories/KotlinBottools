/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 65,
  "slug": "65-test-fixtures-packaging",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging",
  "kind": "issue",
  "title": "Unpublished test fixtures",
  "issueTitle": "Phase 2 · 2 — Unpublished test fixtures in the build conventions",
  "function": "Applying `java-test-fixtures` to a module today would publish its test fixtures, and no check would fail: the publishing plugin adds three test-fixtures variants that reach the `.module` file and the POM while every existing check still passes. This run puts the conventions for unpublished test fixtures in place before any module applies the plugin: `bottools.published-library` skips the three variants wherever the plugin is applied, a new check fails on any test-fixtures variant or capability in a generated `.module` file, and `config/detekt/detekt.yml` excludes `testFixtures` sources from the rules that test code trips, each proved on sample projects as the existing gates are. Build configuration alone: it applies the plugin to no module and adds no library code. Unit 2 of #4, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-21T22:10:35Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-65-unpublished-test-fixtures",
  "baseline": {
    "ref": "main",
    "sha": "d08368e1ea900371c2d33e8df98bc4c5a1ee988e",
    "date": "2026-12-13"
  },
  "asBuilt": {
    "sha": "d2ad6104362d5219aa2f84bb39476ecb723f4aa1",
    "merge": "d2ad6104362d5219aa2f84bb39476ecb723f4aa1",
    "pr": 75,
    "date": "2026-12-22",
    "at": "2026-12-22T14:50:36Z",
    "footprint": {
      "computed": {
        "base": "d08368e",
        "merge": "d2ad610",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 49,
        "add": 35255,
        "del": 9097,
        "byKind": {
          "code": {
            "files": 1,
            "add": 39,
            "del": 5
          },
          "tests": {
            "files": 16,
            "add": 1603,
            "del": 47
          },
          "build": {
            "files": 4,
            "add": 248,
            "del": 12
          },
          "documents": {
            "files": 9,
            "add": 3161,
            "del": 4
          },
          "boards": {
            "files": 19,
            "add": 30204,
            "del": 9029
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 26,
          "add": 33344,
          "del": 9029,
          "kinds": {
            "documents": 3140,
            "boards": 39233
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 22,
              "add": 33161,
              "del": 8980,
              "kinds": {
                "documents": 3140,
                "boards": 39001
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 19,
                  "add": 32071,
                  "del": 8797,
                  "kinds": {
                    "documents": 3140,
                    "boards": 37728
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 16,
                      "add": 31058,
                      "del": 8682,
                      "kinds": {
                        "documents": 3140,
                        "boards": 36600
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 4,
              "add": 183,
              "del": 49,
              "kinds": {
                "boards": 232
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 20,
          "add": 1851,
          "del": 59,
          "kinds": {
            "tests": 1650,
            "build": 260
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 20,
              "add": 1851,
              "del": 59,
              "kinds": {
                "tests": 1650,
                "build": 260
              },
              "system": "build-and-ci-skeleton",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 16,
                  "add": 1603,
                  "del": 47,
                  "kinds": {
                    "tests": 1650
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 16,
                      "add": 1603,
                      "del": 47,
                      "kinds": {
                        "tests": 1650
                      },
                      "system": "build-and-ci-skeleton"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 4,
                  "add": 248,
                  "del": 12,
                  "kinds": {
                    "build": 260
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 4,
                      "add": 248,
                      "del": 12,
                      "kinds": {
                        "build": 260
                      },
                      "system": "build-and-ci-skeleton"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "config/",
          "files": 1,
          "add": 39,
          "del": 5,
          "kinds": {
            "code": 44
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "config/detekt/",
              "files": 1,
              "add": 39,
              "del": 5,
              "kinds": {
                "code": 44
              },
              "system": "build-and-ci-skeleton"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/dashboard.html",
          "add": 8771,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 2696,
          "del": 2355,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 2586,
          "del": 2271,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 2586,
          "del": 2271,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/plan.js",
          "add": 3130,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/plan.json",
          "add": 3127,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dashboard.html",
          "add": 1674,
          "del": 595,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/plan.js",
          "add": 1674,
          "del": 595,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/plan.json",
          "add": 1674,
          "del": 595,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/plan.md",
          "add": 1309,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/superseded/plan-2026-12-22.md",
          "add": 1301,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 619,
          "del": 101,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 466,
          "del": 83,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 312,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 312,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/final-implementation.md",
          "add": 257,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/consequences.md",
          "add": 246,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyNoPublishedTestFixturesComponentTest.kt",
          "add": 242,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 171,
          "del": 37,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektTestFixturesExemptionsIntegrationTest.kt",
          "add": 204,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 197,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 197,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/TestFixturesScanComponentTest.kt",
          "add": 185,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt",
          "add": 174,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/TestFixturesScanDeterministicTest.kt",
          "add": 157,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/TestFixturesSkipIntegrationTest.kt",
          "add": 154,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt",
          "add": 113,
          "del": 8,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/TestFixturesScan.kt",
          "add": 100,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt",
          "add": 90,
          "del": 8,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/VerifyNoPublishedTestFixtures.kt",
          "add": 81,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/SampleProjectComponentTest.kt",
          "add": 65,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
          "add": 59,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/bottools.published-library.gradle.kts",
          "add": 37,
          "del": 9,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt",
          "add": 42,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt",
          "add": 44,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "config/detekt/detekt.yml",
          "add": 39,
          "del": 5,
          "bin": false,
          "kind": "code",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/BotToolsBuild.kt",
          "add": 30,
          "del": 3,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt",
          "add": 22,
          "del": 9,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt",
          "add": 28,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
          "add": 15,
          "del": 7,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 14,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
          "add": 9,
          "del": 5,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/research/README.md",
          "add": 14,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/consequences.md",
          "add": 9,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 7,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/consequences.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 0,
        "add": 0,
        "del": 0
      }
    }
  },
  "systems": [
    {
      "slug": "build-and-ci-skeleton",
      "name": "Build and CI skeleton",
      "slot": 7,
      "top": "Build and CI skeleton",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-22T15:03:04Z",
    "updated": "2026-12-22T15:03:04Z",
    "detail": "Landed in PR #75.",
    "steps": [
      "sizing",
      "interview",
      "research",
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
    "current": [],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "Which detekt rules gain the fixtures exemption?",
        "options": [
          "a. The three a sample contract suite tripped: FunctionNaming, TooManyFunctions, MagicNumber",
          "b. Those three plus UnsafeCallOnNullableType, ThrowingExceptionsWithoutMessageOrCause, TooGenericExceptionCaught",
          "c. Every rule on by default whose default excludes exempt test sources: the six of b plus InstanceOfCheckForException, ForEachOnRange, SpreadOperator",
          "d. All fifteen rules whose default excludes exempt test sources, the six off by default included"
        ],
        "answer": "Every rule on by default whose default excludes exempt test sources: the six of the second option plus InstanceOfCheckForException, ForEachOnRange and SpreadOperator",
        "asked": "2026-12-21T22:32:58Z",
        "answered": "2026-12-21T23:36:23Z"
      },
      {
        "text": "Does the dispatcher rule's test exemption extend to the fixtures?",
        "options": [
          "a. No; the entry stays as it is",
          "b. Yes: excludes gains '**/src/testFixtures/**'"
        ],
        "answer": "Yes: its excludes gain '**/src/testFixtures/**'",
        "asked": "2026-12-21T22:32:58Z",
        "answered": "2026-12-21T23:36:23Z"
      },
      {
        "text": "Does the new check also run before every publication?",
        "options": [
          "a. check only",
          "b. check, and before every publish task, as the metadata check does"
        ],
        "answer": "It runs in check and before every publish task, as the metadata check does",
        "asked": "2026-12-21T22:32:58Z",
        "answered": "2026-12-21T23:36:23Z"
      },
      {
        "text": "What is the new check called?",
        "options": [
          "a. verifyNoTestFixtures",
          "b. verifyUnpublishedTestFixtures",
          "c. verifyNoPublishedTestFixtures"
        ],
        "answer": "verifyNoPublishedTestFixtures",
        "asked": "2026-12-21T22:32:58Z",
        "answered": "2026-12-21T23:36:23Z"
      },
      {
        "text": "Does README.md change?",
        "options": [
          "a. No; CHANGELOG.md carries the entry and CONTRIBUTING.md the description",
          "b. One sentence in README.md's Build section"
        ],
        "answer": "No: CHANGELOG.md carries the entry and CONTRIBUTING.md the description",
        "asked": "2026-12-21T22:32:58Z",
        "answered": "2026-12-21T23:36:23Z"
      }
    ],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 2,
      "since": "2026-12-22T02:15:04Z"
    },
    "stages": [
      {
        "id": "s1",
        "name": "The scan and the check task",
        "state": "done",
        "rows": [
          "module-metadata-check"
        ],
        "brief": "Adds the scan of module metadata for test-fixtures variants and capabilities and the task that fails the build on one, with their tests.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "FixturesScan and TestFixturesScan",
            "state": "done",
            "finished": "2026-12-22T00:35:17Z"
          },
          {
            "id": "b",
            "name": "VerifyNoPublishedTestFixtures",
            "state": "done",
            "finished": "2026-12-22T00:35:36Z"
          },
          {
            "id": "c",
            "name": "Registration function and constant in BotToolsBuild",
            "state": "done",
            "finished": "2026-12-22T00:36:50Z"
          },
          {
            "id": "d",
            "name": "Component and deterministic tests",
            "state": "done",
            "finished": "2026-12-22T00:38:58Z"
          }
        ],
        "started": "2026-12-22T00:33:23Z",
        "finished": "2026-12-22T00:39:09Z",
        "report": "The scan of module metadata (FixturesScan, TestFixturesScan), the VerifyNoPublishedTestFixtures task and BotToolsBuild's registration function and task-name constant are in place; their component and deterministic tests pass."
      },
      {
        "id": "s2",
        "name": "The convention",
        "state": "done",
        "rows": [
          "variant-skip",
          "module-metadata-check"
        ],
        "brief": "Skips the three test-fixtures variants in the published-library convention and joins the new check to check and to every publication.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The skip",
            "state": "done",
            "finished": "2026-12-22T00:40:02Z"
          },
          {
            "id": "b",
            "name": "Registration, hook and check wiring",
            "state": "done",
            "finished": "2026-12-22T00:40:07Z"
          },
          {
            "id": "c",
            "name": "Header and region comments",
            "state": "done",
            "finished": "2026-12-22T00:40:18Z"
          },
          {
            "id": "d",
            "name": "The convention's gating pins",
            "state": "done",
            "finished": "2026-12-22T00:41:03Z"
          }
        ],
        "started": "2026-12-22T00:39:09Z",
        "finished": "2026-12-22T00:41:09Z",
        "report": "bottools.published-library skips the three test-fixtures variants by name once java-test-fixtures is applied, registers verifyNoPublishedTestFixtures, joins it to check and runs it before every publication; its header and region comments say so, and two gating cases pin the skip and the wiring."
      },
      {
        "id": "s3",
        "name": "Sample project support",
        "state": "done",
        "rows": [
          "sample-project-proofs"
        ],
        "brief": "Lets a sample project apply java-test-fixtures, before or after the convention plugin.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "SampleProject.withTestFixtures and FixturesOrder",
            "state": "done",
            "finished": "2026-12-22T00:41:48Z"
          }
        ],
        "started": "2026-12-22T00:41:09Z",
        "finished": "2026-12-22T00:41:55Z",
        "report": "SampleProject.withTestFixtures and FixturesOrder let a sample module apply java-test-fixtures before or after its convention plugin, with a dependency only the fixtures bring and an undocumented fixture class; the factories' output is unchanged."
      },
      {
        "id": "s4",
        "name": "Skip and check proofs",
        "state": "done",
        "rows": [
          "sample-project-proofs"
        ],
        "brief": "Proves on sample projects that the skip keeps the fixtures out of a publication and that the check fails on a variant the skip does not reach.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The skip proof",
            "state": "done",
            "finished": "2026-12-22T00:43:41Z"
          },
          {
            "id": "b",
            "name": "The check proof",
            "state": "done",
            "finished": "2026-12-22T00:46:13Z"
          },
          {
            "id": "c",
            "name": "Publication to a scratch repository",
            "state": "done",
            "finished": "2026-12-22T00:48:25Z"
          },
          {
            "id": "d",
            "name": "Configuration-cache reuse",
            "state": "done",
            "finished": "2026-12-22T00:49:57Z"
          }
        ],
        "started": "2026-12-22T00:41:55Z",
        "finished": "2026-12-22T00:50:04Z",
        "report": "On sample projects, a published module with test fixtures, in either plugin order, generates metadata and a POM free of them and passes check with detektTestFixtures; a feature named like the fixtures and one carrying their capability each fail verifyNoPublishedTestFixtures and are not published; the Maven Local and configuration-cache tests pass with a fixtures module. In the publish build the metadata check is up to date rather than run again, and the case accepts either outcome."
      },
      {
        "id": "s5",
        "name": "Convention checks",
        "state": "done",
        "rows": [
          "variant-skip",
          "module-metadata-check",
          "sample-project-proofs"
        ],
        "brief": "The convention's tests pass and every module of the repository passes the new check.",
        "kind": "check",
        "steps": [
          {
            "id": "a",
            "name": "Run the commands of section 8.7 for s1 to s4",
            "state": "done",
            "finished": "2026-12-22T01:03:18Z"
          }
        ],
        "started": "2026-12-22T00:50:04Z",
        "finished": "2026-12-22T01:03:25Z",
        "report": "The convention's tests pass: the new component, deterministic, gating, integration, end-to-end and configuration-cache classes, and the existing nested builds that run check or publish. verifyNoPublishedTestFixtures passes in all six modules of the repository, joins every module's check, and runs before each publication to a scratch Maven Local.",
        "result": "passed"
      },
      {
        "id": "s6",
        "name": "detekt exemptions",
        "state": "done",
        "rows": [
          "detekt-fixtures-excludes"
        ],
        "brief": "Leaves test fixtures alone in the nine rules that test code trips and in the dispatcher rule, and keeps the sample projects' copy equal.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The detekt file",
            "state": "done",
            "finished": "2026-12-22T01:03:36Z"
          },
          {
            "id": "b",
            "name": "The sample projects' copy",
            "state": "done",
            "finished": "2026-12-22T01:03:46Z"
          },
          {
            "id": "c",
            "name": "The gating pins",
            "state": "done",
            "finished": "2026-12-22T01:04:12Z"
          }
        ],
        "started": "2026-12-22T01:03:25Z",
        "finished": "2026-12-22T01:04:19Z",
        "report": "config/detekt/detekt.yml leaves src/testFixtures alone in InjectDispatcher and in nine rules that test code trips, each restating detekt's eight test paths, keeps one style block and gives neither source guard an excludes; the sample projects' copy equals the file, and the gating pins of the ten entries and the single style key pass."
      },
      {
        "id": "s7",
        "name": "detekt proofs",
        "state": "done",
        "rows": [
          "sample-project-proofs",
          "detekt-fixtures-excludes"
        ],
        "brief": "Proves the exemptions on sample projects and that the two source guards and the swallowed-cancellation rule still read test fixtures.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The nine rules",
            "state": "done",
            "finished": "2026-12-22T01:06:12Z"
          },
          {
            "id": "b",
            "name": "The dispatcher rule",
            "state": "done",
            "finished": "2026-12-22T01:09:01Z"
          },
          {
            "id": "c",
            "name": "The call ban",
            "state": "done",
            "finished": "2026-12-22T01:09:07Z"
          },
          {
            "id": "d",
            "name": "The import guard",
            "state": "done",
            "finished": "2026-12-22T01:12:14Z"
          },
          {
            "id": "e",
            "name": "The swallowed-cancellation rule",
            "state": "done",
            "finished": "2026-12-22T01:12:21Z"
          }
        ],
        "started": "2026-12-22T01:04:19Z",
        "finished": "2026-12-22T01:12:27Z",
        "report": "On sample projects, each of the nine seeds is reported by its rule in main sources and passes detektTestFixtures in test fixtures; a dispatcher named in test fixtures is not reported; mapCatching and recoverCatching, a java.time.Instant import in bottools-core and a swallowed cancellation in test fixtures each fail detektTestFixtures, and the rule's compliant shape passes there."
      },
      {
        "id": "s8",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "Brings CONTRIBUTING and the CHANGELOG up to date with the change.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "CONTRIBUTING",
            "state": "done",
            "finished": "2026-12-22T01:12:39Z"
          },
          {
            "id": "b",
            "name": "CHANGELOG",
            "state": "done",
            "finished": "2026-12-22T01:12:45Z"
          }
        ],
        "started": "2026-12-22T01:12:27Z",
        "finished": "2026-12-22T01:12:51Z",
        "report": "CONTRIBUTING.md gains the test-fixtures coding rule and a row for verifyNoPublishedTestFixtures, names the check in the build row and extends the detekt rule; CHANGELOG.md records the change under Unreleased, Added. README.md is unchanged: it names no build check, version or detekt rule."
      },
      {
        "id": "s9",
        "name": "Verification",
        "state": "done",
        "rows": [
          "variant-skip",
          "module-metadata-check",
          "detekt-fixtures-excludes",
          "sample-project-proofs",
          "readme-changelog"
        ],
        "brief": "Runs every check and test the change exercises.",
        "kind": "check",
        "steps": [
          {
            "id": "a",
            "name": "Run the commands of section 8.7",
            "state": "done",
            "finished": "2026-12-22T01:29:31Z"
          }
        ],
        "started": "2026-12-22T01:12:51Z",
        "finished": "2026-12-22T01:29:37Z",
        "report": "Every verification command of the plan passes: the new and extended build-logic tests in the component, deterministic, gating, integration, end-to-end and nonfunctional sets, and the existing nested builds that run check, a publish task or a detekt task. At the root, verifyNoPublishedTestFixtures passes in all six modules, is in every module's check, runs before each publication to a scratch Maven Local, and detekt, detektMain and detektTest pass with the changed configuration.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot"
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-22T15:03:04Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-21T22:10:35Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-21T22:10:35Z",
          "ended": "2026-12-21T22:32:58Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-21T22:10:35Z"
          },
          "detail": "Sized as a change to the build conventions alone, planned from the phase design's unit for unpublished test fixtures.",
          "interview": [
            {
              "text": "Which detekt rules gain the fixtures exemption?",
              "options": [
                "a. The three a sample contract suite tripped: FunctionNaming, TooManyFunctions, MagicNumber",
                "b. Those three plus UnsafeCallOnNullableType, ThrowingExceptionsWithoutMessageOrCause, TooGenericExceptionCaught",
                "c. Every rule on by default whose default excludes exempt test sources: the six of b plus InstanceOfCheckForException, ForEachOnRange, SpreadOperator",
                "d. All fifteen rules whose default excludes exempt test sources, the six off by default included"
              ],
              "answer": "Every rule on by default whose default excludes exempt test sources: the six of the second option plus InstanceOfCheckForException, ForEachOnRange and SpreadOperator",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            },
            {
              "text": "Does the dispatcher rule's test exemption extend to the fixtures?",
              "options": [
                "a. No; the entry stays as it is",
                "b. Yes: excludes gains '**/src/testFixtures/**'"
              ],
              "answer": "Yes: its excludes gain '**/src/testFixtures/**'",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            },
            {
              "text": "Does the new check also run before every publication?",
              "options": [
                "a. check only",
                "b. check, and before every publish task, as the metadata check does"
              ],
              "answer": "It runs in check and before every publish task, as the metadata check does",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            },
            {
              "text": "What is the new check called?",
              "options": [
                "a. verifyNoTestFixtures",
                "b. verifyUnpublishedTestFixtures",
                "c. verifyNoPublishedTestFixtures"
              ],
              "answer": "verifyNoPublishedTestFixtures",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            },
            {
              "text": "Does README.md change?",
              "options": [
                "a. No; CHANGELOG.md carries the entry and CONTRIBUTING.md the description",
                "b. One sentence in README.md's Build section"
              ],
              "answer": "No: CHANGELOG.md carries the entry and CONTRIBUTING.md the description",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-21T23:36:23Z",
          "ended": "2026-12-21T23:40:50Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-21T23:36:23Z"
          },
          "detail": "Resumed at the interview.",
          "interview": [
            {
              "text": "Which detekt rules gain the fixtures exemption?",
              "options": [
                "a. The three a sample contract suite tripped: FunctionNaming, TooManyFunctions, MagicNumber",
                "b. Those three plus UnsafeCallOnNullableType, ThrowingExceptionsWithoutMessageOrCause, TooGenericExceptionCaught",
                "c. Every rule on by default whose default excludes exempt test sources: the six of b plus InstanceOfCheckForException, ForEachOnRange, SpreadOperator",
                "d. All fifteen rules whose default excludes exempt test sources, the six off by default included"
              ],
              "answer": "Every rule on by default whose default excludes exempt test sources: the six of the second option plus InstanceOfCheckForException, ForEachOnRange and SpreadOperator",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            },
            {
              "text": "Does the dispatcher rule's test exemption extend to the fixtures?",
              "options": [
                "a. No; the entry stays as it is",
                "b. Yes: excludes gains '**/src/testFixtures/**'"
              ],
              "answer": "Yes: its excludes gain '**/src/testFixtures/**'",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            },
            {
              "text": "Does the new check also run before every publication?",
              "options": [
                "a. check only",
                "b. check, and before every publish task, as the metadata check does"
              ],
              "answer": "It runs in check and before every publish task, as the metadata check does",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            },
            {
              "text": "What is the new check called?",
              "options": [
                "a. verifyNoTestFixtures",
                "b. verifyUnpublishedTestFixtures",
                "c. verifyNoPublishedTestFixtures"
              ],
              "answer": "verifyNoPublishedTestFixtures",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            },
            {
              "text": "Does README.md change?",
              "options": [
                "a. No; CHANGELOG.md carries the entry and CONTRIBUTING.md the description",
                "b. One sentence in README.md's Build section"
              ],
              "answer": "No: CHANGELOG.md carries the entry and CONTRIBUTING.md the description",
              "asked": "2026-12-21T22:32:58Z",
              "answered": "2026-12-21T23:36:23Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-21T23:40:50Z",
          "ended": "2026-12-22T00:31:49Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-22T00:30:11Z"
          },
          "detail": "The consequences record that no published artifact changes, that every published module gains the new check and every detekt run the fixtures exemptions, which units and issues rely on them, seven known gaps and the follow-ups with their owners.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-21T23:40:50Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-21T23:40:50Z",
                "finished": "2026-12-21T23:43:09Z",
                "report": "The slice holds against the code as it stands: no module applies java-test-fixtures, the three checks and their hooks sit where the design cites them, and the detekt file and its gated copy are equal as the failure foundations left them."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-21T23:43:09Z",
                "finished": "2026-12-22T00:01:56Z",
                "report": "The draft holds the by-name skip, the fourth check in check and before every publication, the nine restated detekt exemptions with the dispatcher rule's, the copy and its pins, and a proof of each on sample projects."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-22T00:01:56Z",
                "finished": "2026-12-22T00:18:15Z",
                "report": "The check found the plan true to the code and to the landed failure foundations, corrected its module counts, one workspace label and three proof assertions in place, and accepted it.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-22T00:18:15Z",
                "finished": "2026-12-22T00:30:11Z",
                "report": "The consequences record that no published artifact changes, that every published module gains the new check and every detekt run the fixtures exemptions, which units and issues rely on them, seven known gaps and the follow-ups with their owners."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-22T00:30:11Z",
                "finished": "2026-12-22T00:31:49Z",
                "report": "The plan is accepted: the publication skips the test-fixtures variants, a new check fails on any that reaches module metadata, and nine detekt rules and the dispatcher rule leave test fixtures alone, each proved on sample projects in nine stages."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-22T00:31:49Z",
          "ended": "2026-12-22T00:33:23Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-22T00:31:49Z"
          },
          "detail": "The plan is accepted: the publication skips the test-fixtures variants, a new check fails on any that reaches module metadata, and nine detekt rules and the dispatcher rule leave test fixtures alone, each proved on sample projects in nine stages.",
          "branch": "feat/issue-65-unpublished-test-fixtures"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-22T00:33:23Z",
          "ended": "2026-12-22T01:49:41Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T01:29:37Z",
            "note": "s9 reported done; Quality Review next"
          },
          "detail": "Every verification command of the plan passes: the new and extended build-logic tests in the component, deterministic, gating, integration, end-to-end and nonfunctional sets, and the existing nested builds that run check, a publish task or a detekt task. At the root, verifyNoPublishedTestFixtures passes in all six modules, is in every module's check, runs before each publication to a scratch Maven Local, and detekt, detektMain and detektTest pass with the changed configuration.",
          "stages": [
            {
              "id": "s1",
              "name": "The scan and the check task",
              "state": "done",
              "rows": [
                "module-metadata-check"
              ],
              "brief": "Adds the scan of module metadata for test-fixtures variants and capabilities and the task that fails the build on one, with their tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "FixturesScan and TestFixturesScan",
                  "state": "done",
                  "finished": "2026-12-22T00:35:17Z"
                },
                {
                  "id": "b",
                  "name": "VerifyNoPublishedTestFixtures",
                  "state": "done",
                  "finished": "2026-12-22T00:35:36Z"
                },
                {
                  "id": "c",
                  "name": "Registration function and constant in BotToolsBuild",
                  "state": "done",
                  "finished": "2026-12-22T00:36:50Z"
                },
                {
                  "id": "d",
                  "name": "Component and deterministic tests",
                  "state": "done",
                  "finished": "2026-12-22T00:38:58Z"
                }
              ],
              "started": "2026-12-22T00:33:23Z",
              "finished": "2026-12-22T00:39:09Z",
              "report": "The scan of module metadata (FixturesScan, TestFixturesScan), the VerifyNoPublishedTestFixtures task and BotToolsBuild's registration function and task-name constant are in place; their component and deterministic tests pass."
            },
            {
              "id": "s2",
              "name": "The convention",
              "state": "done",
              "rows": [
                "variant-skip",
                "module-metadata-check"
              ],
              "brief": "Skips the three test-fixtures variants in the published-library convention and joins the new check to check and to every publication.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The skip",
                  "state": "done",
                  "finished": "2026-12-22T00:40:02Z"
                },
                {
                  "id": "b",
                  "name": "Registration, hook and check wiring",
                  "state": "done",
                  "finished": "2026-12-22T00:40:07Z"
                },
                {
                  "id": "c",
                  "name": "Header and region comments",
                  "state": "done",
                  "finished": "2026-12-22T00:40:18Z"
                },
                {
                  "id": "d",
                  "name": "The convention's gating pins",
                  "state": "done",
                  "finished": "2026-12-22T00:41:03Z"
                }
              ],
              "started": "2026-12-22T00:39:09Z",
              "finished": "2026-12-22T00:41:09Z",
              "report": "bottools.published-library skips the three test-fixtures variants by name once java-test-fixtures is applied, registers verifyNoPublishedTestFixtures, joins it to check and runs it before every publication; its header and region comments say so, and two gating cases pin the skip and the wiring."
            },
            {
              "id": "s3",
              "name": "Sample project support",
              "state": "done",
              "rows": [
                "sample-project-proofs"
              ],
              "brief": "Lets a sample project apply java-test-fixtures, before or after the convention plugin.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "SampleProject.withTestFixtures and FixturesOrder",
                  "state": "done",
                  "finished": "2026-12-22T00:41:48Z"
                }
              ],
              "started": "2026-12-22T00:41:09Z",
              "finished": "2026-12-22T00:41:55Z",
              "report": "SampleProject.withTestFixtures and FixturesOrder let a sample module apply java-test-fixtures before or after its convention plugin, with a dependency only the fixtures bring and an undocumented fixture class; the factories' output is unchanged."
            },
            {
              "id": "s4",
              "name": "Skip and check proofs",
              "state": "done",
              "rows": [
                "sample-project-proofs"
              ],
              "brief": "Proves on sample projects that the skip keeps the fixtures out of a publication and that the check fails on a variant the skip does not reach.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The skip proof",
                  "state": "done",
                  "finished": "2026-12-22T00:43:41Z"
                },
                {
                  "id": "b",
                  "name": "The check proof",
                  "state": "done",
                  "finished": "2026-12-22T00:46:13Z"
                },
                {
                  "id": "c",
                  "name": "Publication to a scratch repository",
                  "state": "done",
                  "finished": "2026-12-22T00:48:25Z"
                },
                {
                  "id": "d",
                  "name": "Configuration-cache reuse",
                  "state": "done",
                  "finished": "2026-12-22T00:49:57Z"
                }
              ],
              "started": "2026-12-22T00:41:55Z",
              "finished": "2026-12-22T00:50:04Z",
              "report": "On sample projects, a published module with test fixtures, in either plugin order, generates metadata and a POM free of them and passes check with detektTestFixtures; a feature named like the fixtures and one carrying their capability each fail verifyNoPublishedTestFixtures and are not published; the Maven Local and configuration-cache tests pass with a fixtures module. In the publish build the metadata check is up to date rather than run again, and the case accepts either outcome."
            },
            {
              "id": "s5",
              "name": "Convention checks",
              "state": "done",
              "rows": [
                "variant-skip",
                "module-metadata-check",
                "sample-project-proofs"
              ],
              "brief": "The convention's tests pass and every module of the repository passes the new check.",
              "kind": "check",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the commands of section 8.7 for s1 to s4",
                  "state": "done",
                  "finished": "2026-12-22T01:03:18Z"
                }
              ],
              "started": "2026-12-22T00:50:04Z",
              "finished": "2026-12-22T01:03:25Z",
              "report": "The convention's tests pass: the new component, deterministic, gating, integration, end-to-end and configuration-cache classes, and the existing nested builds that run check or publish. verifyNoPublishedTestFixtures passes in all six modules of the repository, joins every module's check, and runs before each publication to a scratch Maven Local.",
              "result": "passed"
            },
            {
              "id": "s6",
              "name": "detekt exemptions",
              "state": "done",
              "rows": [
                "detekt-fixtures-excludes"
              ],
              "brief": "Leaves test fixtures alone in the nine rules that test code trips and in the dispatcher rule, and keeps the sample projects' copy equal.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The detekt file",
                  "state": "done",
                  "finished": "2026-12-22T01:03:36Z"
                },
                {
                  "id": "b",
                  "name": "The sample projects' copy",
                  "state": "done",
                  "finished": "2026-12-22T01:03:46Z"
                },
                {
                  "id": "c",
                  "name": "The gating pins",
                  "state": "done",
                  "finished": "2026-12-22T01:04:12Z"
                }
              ],
              "started": "2026-12-22T01:03:25Z",
              "finished": "2026-12-22T01:04:19Z",
              "report": "config/detekt/detekt.yml leaves src/testFixtures alone in InjectDispatcher and in nine rules that test code trips, each restating detekt's eight test paths, keeps one style block and gives neither source guard an excludes; the sample projects' copy equals the file, and the gating pins of the ten entries and the single style key pass."
            },
            {
              "id": "s7",
              "name": "detekt proofs",
              "state": "done",
              "rows": [
                "sample-project-proofs",
                "detekt-fixtures-excludes"
              ],
              "brief": "Proves the exemptions on sample projects and that the two source guards and the swallowed-cancellation rule still read test fixtures.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The nine rules",
                  "state": "done",
                  "finished": "2026-12-22T01:06:12Z"
                },
                {
                  "id": "b",
                  "name": "The dispatcher rule",
                  "state": "done",
                  "finished": "2026-12-22T01:09:01Z"
                },
                {
                  "id": "c",
                  "name": "The call ban",
                  "state": "done",
                  "finished": "2026-12-22T01:09:07Z"
                },
                {
                  "id": "d",
                  "name": "The import guard",
                  "state": "done",
                  "finished": "2026-12-22T01:12:14Z"
                },
                {
                  "id": "e",
                  "name": "The swallowed-cancellation rule",
                  "state": "done",
                  "finished": "2026-12-22T01:12:21Z"
                }
              ],
              "started": "2026-12-22T01:04:19Z",
              "finished": "2026-12-22T01:12:27Z",
              "report": "On sample projects, each of the nine seeds is reported by its rule in main sources and passes detektTestFixtures in test fixtures; a dispatcher named in test fixtures is not reported; mapCatching and recoverCatching, a java.time.Instant import in bottools-core and a swallowed cancellation in test fixtures each fail detektTestFixtures, and the rule's compliant shape passes there."
            },
            {
              "id": "s8",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "Brings CONTRIBUTING and the CHANGELOG up to date with the change.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "CONTRIBUTING",
                  "state": "done",
                  "finished": "2026-12-22T01:12:39Z"
                },
                {
                  "id": "b",
                  "name": "CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-22T01:12:45Z"
                }
              ],
              "started": "2026-12-22T01:12:27Z",
              "finished": "2026-12-22T01:12:51Z",
              "report": "CONTRIBUTING.md gains the test-fixtures coding rule and a row for verifyNoPublishedTestFixtures, names the check in the build row and extends the detekt rule; CHANGELOG.md records the change under Unreleased, Added. README.md is unchanged: it names no build check, version or detekt rule."
            },
            {
              "id": "s9",
              "name": "Verification",
              "state": "done",
              "rows": [
                "variant-skip",
                "module-metadata-check",
                "detekt-fixtures-excludes",
                "sample-project-proofs",
                "readme-changelog"
              ],
              "brief": "Runs every check and test the change exercises.",
              "kind": "check",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the commands of section 8.7",
                  "state": "done",
                  "finished": "2026-12-22T01:29:31Z"
                }
              ],
              "started": "2026-12-22T01:12:51Z",
              "finished": "2026-12-22T01:29:37Z",
              "report": "Every verification command of the plan passes: the new and extended build-logic tests in the component, deterministic, gating, integration, end-to-end and nonfunctional sets, and the existing nested builds that run check, a publish task or a detekt task. At the root, verifyNoPublishedTestFixtures passes in all six modules, is in every module's check, runs before each publication to a scratch Maven Local, and detekt, detektMain and detektTest pass with the changed configuration.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": null,
          "ended": "2026-12-22T01:49:41Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T01:29:37Z",
            "note": "s9 reported done; Quality Review next"
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T01:49:41Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "startUnrecorded": true,
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/ca070e8d/tests/index.html",
              "note": "The tests this review ran passed: 161 tests in 21 build-logic classes, none failed or skipped. 4 findings (4 other; 4 test), none in the code. They touch the check of the `.module` file for test fixtures and the proofs on sample projects."
            }
          ]
        },
        {
          "since": "2026-12-22T01:54:25Z",
          "ended": "2026-12-22T02:15:04Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T01:54:25Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T02:15:04Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/949b5d33/tests/index.html",
              "note": "The tests this review ran passed: 168 tests in 21 build-logic classes, none failed or skipped. 1 finding (1 other; 1 test), none in the code. It touches the skip of the three test-fixtures variants and the proofs on sample projects; the plan is revised before the fixes."
            }
          ]
        },
        {
          "since": "2026-12-22T02:33:20Z",
          "ended": "2026-12-22T02:51:22Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T02:33:20Z",
            "note": "s9 reported done"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T02:51:22Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 6
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/dda89436/tests/index.html",
              "note": "The tests this review ran passed: 168 tests in 21 build-logic classes, none failed or skipped. 6 findings (6 other; 6 test), none in the code. They touch the skip of the three test-fixtures variants, the check of the `.module` file for test fixtures, the `testFixtures` excludes in detekt's configuration and the proofs on sample projects. This was the last review pass allowed, so how the findings are settled waits on you."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-22T01:49:41Z",
          "ended": "2026-12-22T01:54:25Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T01:54:25Z",
            "note": "fixes"
          },
          "detail": "The component tests now check the not-JSON message, the dropped non-object variants, a scan failure's own cause, the 20-finding boundary and the order across two files. The deterministic tests pin how a nameless variant and a capability with no group or version are reported. The nonfunctional tests check that the new check and the fixtures' detekt task are in the build's task graph and that the check is up to date on reuse. The gating set keeps its scope of root scripts, convention files and workflows.",
          "remediation": {
            "pass": 1,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T01:49:41Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "startUnrecorded": true,
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/ca070e8d/tests/index.html",
              "note": "The tests this review ran passed: 161 tests in 21 build-logic classes, none failed or skipped. 4 findings (4 other; 4 test), none in the code. They touch the check of the `.module` file for test fixtures and the proofs on sample projects."
            }
          ]
        },
        {
          "since": "2026-12-22T02:15:04Z",
          "ended": "2026-12-22T02:32:42Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T02:15:04Z",
            "note": "Quality Review 2: changes-requested"
          },
          "detail": "Quality Review 2: changes requested, 1 finding (1 other; 1 test); a Resolution: a plan re-pass, then the fixes, then the next review.",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation"
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T02:15:04Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/949b5d33/tests/index.html",
              "note": "The tests this review ran passed: 168 tests in 21 build-logic classes, none failed or skipped. 1 finding (1 other; 1 test), none in the code. It touches the skip of the three test-fixtures variants and the proofs on sample projects; the plan is revised before the fixes."
            }
          ],
          "outage": "The process exited while the fixes for review pass 2 were being made."
        },
        {
          "since": "2026-12-22T02:54:29Z",
          "ended": "2026-12-22T03:00:08Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T03:00:08Z",
            "note": "fixes"
          },
          "detail": "The helper that adds test fixtures to a sample project has its own tests, the two sample modules are shown to apply the plugins in opposite orders, three unusual metadata inputs are covered, and the published jars are opened and hold no fixture class. The plan now says that only an edit of the convention reaches the path for a missing sources variant, and the untested src/test exemption is recorded as a known gap.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot"
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T02:51:22Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 6
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/dda89436/tests/index.html",
              "note": "The tests this review ran passed: 168 tests in 21 build-logic classes, none failed or skipped. 6 findings (6 other; 6 test), none in the code. They touch the skip of the three test-fixtures variants, the check of the `.module` file for test fixtures, the `testFixtures` excludes in detekt's configuration and the proofs on sample projects. This was the last review pass allowed, so how the findings are settled waits on you.",
              "route": "on-the-spot"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-22T03:00:08Z",
          "ended": "2026-12-22T04:23:35Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-22T04:20:49Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-22T03:00:08Z",
                "finished": "2026-12-22T03:17:16Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-22T03:17:16Z",
                "finished": "2026-12-22T03:34:50Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-22T03:34:50Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-22T03:34:50Z",
                "finished": "2026-12-22T04:03:01Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-22T04:03:01Z",
                "finished": "2026-12-22T04:03:41Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T04:04:38Z",
                "finished": "2026-12-22T04:17:08Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-22T04:17:08Z",
                "finished": "2026-12-22T04:20:49Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Merge with one low test finding, the unproven src/test exemption, accepted as a known gap?",
              "options": [
                "Merge",
                "Do not merge yet"
              ],
              "answer": null,
              "asked": "2026-12-22T04:23:35Z",
              "answered": "2026-12-22T14:38:42Z"
            }
          ]
        }
      ],
      "landing": [
        {
          "since": "2026-12-22T14:38:42Z",
          "ended": "2026-12-22T14:39:33Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-22T14:38:42Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-22T14:39:33Z",
          "ended": "2026-12-22T15:03:04Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-22T14:51:41Z"
          },
          "detail": "Landed in PR #75."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T01:49:41Z",
        "findings": {
          "test": 4,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 4
        },
        "route": "remediation",
        "startUnrecorded": true,
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/ca070e8d/tests/index.html",
        "note": "The tests this review ran passed: 161 tests in 21 build-logic classes, none failed or skipped. 4 findings (4 other; 4 test), none in the code. They touch the check of the `.module` file for test fixtures and the proofs on sample projects."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T02:15:04Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/949b5d33/tests/index.html",
        "note": "The tests this review ran passed: 168 tests in 21 build-logic classes, none failed or skipped. 1 finding (1 other; 1 test), none in the code. It touches the skip of the three test-fixtures variants and the proofs on sample projects; the plan is revised before the fixes."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T02:51:22Z",
        "findings": {
          "test": 6,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 6
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/dda89436/tests/index.html",
        "note": "The tests this review ran passed: 168 tests in 21 build-logic classes, none failed or skipped. 6 findings (6 other; 6 test), none in the code. They touch the skip of the three test-fixtures variants, the check of the `.module` file for test fixtures, the `testFixtures` excludes in detekt's configuration and the proofs on sample projects. This was the last review pass allowed, so how the findings are settled waits on you.",
        "route": "on-the-spot"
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
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-21T22:32:58Z",
        "ended": "2026-12-21T23:36:23Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-22T02:51:22Z",
        "ended": "2026-12-22T02:54:29Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-22T04:23:35Z",
        "ended": "2026-12-22T14:38:42Z",
        "by": "halted"
      }
    ],
    "outages": [
      {
        "step": "remediation",
        "since": "2026-12-22T02:32:42Z",
        "ended": "2026-12-22T02:33:20Z",
        "reason": "The process exited while the fixes for review pass 2 were being made."
      }
    ],
    "asked": [
      {
        "step": "remediation",
        "text": "How are the third review pass's six findings settled?",
        "options": [
          "a. Fix five of them and the three weak assertions, rerun the changed tests and go on to the documents without a fourth review; accept the optional one on src/test",
          "b. The same fixes, then a fourth review pass",
          "c. Correct only the false statement in the plan and consequences, and accept the other five"
        ],
        "answer": null,
        "asked": "2026-12-22T02:51:22Z",
        "answered": "2026-12-22T02:54:29Z"
      },
      {
        "step": "document",
        "text": "Merge with one low test finding, the unproven src/test exemption, accepted as a known gap?",
        "options": [
          "Merge",
          "Do not merge yet"
        ],
        "answer": null,
        "asked": "2026-12-22T04:23:35Z",
        "answered": "2026-12-22T14:38:42Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-22T03:00:08Z",
          "finished": "2026-12-22T03:17:16Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-22T03:17:16Z",
          "finished": "2026-12-22T03:34:50Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-22T03:34:50Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-22T03:34:50Z",
          "finished": "2026-12-22T04:03:01Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-22T04:03:01Z",
          "finished": "2026-12-22T04:03:41Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-22T04:04:38Z",
          "finished": "2026-12-22T04:17:08Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-22T04:17:08Z",
          "finished": "2026-12-22T04:20:49Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified, in #4's run",
      "date": "2026-12-06",
      "ref": "../research/README.md",
      "note": "written on this board at sized from #4's research on packaging the port contract suite (question 7, its findings file and the summary's contract-suite section) and architecture §2, with this unit's row in §13.1"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.11, its non-goals (§4), alternatives (§12) and risks (§14), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-22",
      "ref": "plan.md",
      "note": "nine stages, from the scan and the check task to the verification, with the consequences; the plan adds the options it weighed on a per-module opt-out, the variants the check reads, the rules to restate and the rules still held"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-22",
      "ref": "PR #75",
      "note": "merged as d2ad610"
    }
  ],
  "trail": [
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Answers to five questions on the scope of the detekt exemptions, the dispatcher rule, the new check's hooks and name, and the README.)"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The slice holds against the code as it stands: no module applies java-test-fixtures, the three checks and their hooks sit where the design cites them, and the detekt file and its gated copy are equal as the failure foundations left them."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft holds the by-name skip, the fourth check in check and before every publication, the nine restated detekt exemptions with the dispatcher rule's, the copy and its pins, and a proof of each on sample projects."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check found the plan true to the code and to the landed failure foundations, corrected its module counts, one workspace label and three proof assertions in place, and accepted it."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record that no published artifact changes, that every published module gains the new check and every detekt run the fixtures exemptions, which units and issues rely on them, seven known gaps and the follow-ups with their owners."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Branch `feat/issue-65-unpublished-test-fixtures` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s1 done; s2 current: The convention"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s2 done; s3 current: Sample project support"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s3 done; s4 current: Skip and check proofs"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s4 done; s5 current: Convention checks"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s5 done; s6 current: detekt exemptions"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s6 done; s7 current: detekt proofs"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s7 done; s8 current: Documents"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s8 done; s9 current: Verification"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Implementation done (9 stages); Quality Review next"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: changes requested, 4 findings (4 other; 4 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction: fixes"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Implementation done (9 stages)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: changes requested, 6 findings (6 other; 6 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at Resolution: waiting on you (How to settle the six low test findings of the third review pass, the last one allowed.)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at the Resolution of Quality Review 3"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 3: fixes"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (Whether to merge with one low test finding accepted as a known gap instead of fixed.)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landed in PR #75, merge d2ad610",
      "ref": "PR #75"
    }
  ],
  "rows": [
    {
      "id": "variant-skip",
      "group": "Build",
      "name": "The skip of the three test-fixtures variants",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic`: `bottools.published-library`",
      "gap": {
        "kind": "risk",
        "summary": "Nothing keeps a module's test fixtures out of its publication. The published-library convention configures the `java` component with its sources jar and skips no variant, so once a module applies `java-test-fixtures` the publishing plugin publishes three test-fixtures variants, one more than the skip Gradle documents covers.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:34` — the publication configured with its sources jar, and no variant skipped",
          "`../research/contract-suite-packaging.md:89` — vanniktech maven-publish 0.37.0 adds `testFixturesSourcesElements` beside Gradle's two test-fixtures variants, so the documented two-line skip leaves the sources variant published",
          "`../research/README.md:821` — the three variants are skipped in `bottools.published-library`, each looked up by name"
        ],
        "source": "../research/README.md, The contract suite",
        "link": "../research/README.md#the-contract-suite"
      },
      "options": [
        {
          "id": "skip-three-by-name",
          "name": "`bottools.published-library` skips the three test-fixtures variants, each looked up by name, wherever the plugin is applied",
          "verdict": "accepted",
          "why": "With the three skips the `.module` file holds the main variants alone and the POM no test dependency, whichever order a module applies the plugins; `bottools-http`'s fixtures later need no further change.",
          "source": "../architecture.md §7.11",
          "link": "../architecture.md#711-build-changes"
        },
        {
          "id": "documented-two-line-skip",
          "name": "Gradle's documented skip of the two test-fixtures variants",
          "verdict": "declined",
          "why": "The publishing plugin adds a third variant, `testFixturesSourcesElements`, whenever the sources jar is on, and the two-line skip leaves it in the `.module` file.",
          "source": "../research/contract-suite-packaging.md F3",
          "link": "../research/contract-suite-packaging.md"
        },
        {
          "id": "separate-suite-module",
          "name": "A separate unpublished module for the contract suite, with no test fixtures at all",
          "verdict": "declined",
          "why": "It loses `internal` access and carries explicit API mode, an ABI dump and Dokka for a test suite.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "publish-fixtures-now",
          "name": "Publishing the test fixtures now",
          "verdict": "declined",
          "why": "This phase publishes no test fixtures; publishing them for plugin and provider authors is a later phase of the parent design.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "per-module-opt-out",
          "name": "A per-module opt-out of the skip",
          "verdict": "declined",
          "why": "An opt-out would let a module publish its fixtures; with none, publishing them stays the later edit of one convention, with its proofs.",
          "source": "plan.md §4",
          "link": "plan.md#no-per-module-opt-out-of-the-skip-or-the-check"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`bottools.published-library` skips `testFixturesApiElements`, `testFixturesRuntimeElements` and `testFixturesSourcesElements` in every module that applies `java-test-fixtures`.",
            "ref": "plan.md#64-the-convention",
            "excerpt": {
              "ref": "plan.md#64-the-convention",
              "heading": "6.4 The convention",
              "paragraph": "Stage s2. `bottools.published-library.gradle.kts`:",
              "hash": "2ffb896f1a8a"
            }
          },
          {
            "text": "Each of the three variants is looked up by name, so one that is absent is passed over.",
            "ref": "plan.md#64-the-convention",
            "excerpt": {
              "ref": "plan.md#64-the-convention",
              "heading": "6.4 The convention",
              "paragraph": "Stage s2. `bottools.published-library.gradle.kts`:",
              "hash": "2ffb896f1a8a"
            }
          },
          {
            "text": "The skip is registered after the publication is configured, so it holds in either order of the two plugins.",
            "ref": "plan.md#52-how-the-skip-and-the-check-meet-a-publication",
            "excerpt": {
              "ref": "plan.md#52-how-the-skip-and-the-check-meet-a-publication",
              "heading": "5.2 How the skip and the check meet a publication",
              "paragraph": "The skip removes what Gradle and vanniktech add. The check is the second line of defence: it reads the generated `.module` file, so it fails on the fixtures variants if the skip is removed or a later Gradle or vanniktech release adds a fourth, and on a feature a module registers under the fixtures' name or capability, which the by-name skip does not reach. The skip has no opt-out, so the only seeds that reach the check are variants the skip does not name; the proofs of §6.7 use two such features.",
              "hash": "a925e837997c"
            }
          },
          {
            "text": "No module can opt out of the skip.",
            "ref": "plan.md#no-per-module-opt-out-of-the-skip-or-the-check",
            "excerpt": {
              "ref": "plan.md#no-per-module-opt-out-of-the-skip-or-the-check",
              "heading": "No per-module opt-out of the skip or the check",
              "paragraph": "A module cannot un-skip a variant or switch the check off, and the task has no property that allows a variant.",
              "hash": "07ce0cde43e3"
            }
          }
        ],
        "defense": "Gradle's documented skip covers two of the three variants, and the publishing plugin adds the fixtures' sources as a third whenever the sources jar is on, so the convention names all three. Each is looked up by name, which passes over the sources variant when the sources jar is off. The callback is registered after the publication is configured, so it runs after the publishing plugin's own callback in either plugin order, and with no opt-out the only way to publish fixtures stays a later edit of this one convention.",
        "steps": [
          {
            "id": "s2.a",
            "what": "Add a `test fixtures` region after the publication region of the convention script: a `plugins.withId(\"java-test-fixtures\")` callback that skips each of the three variants it finds by name and logs the ones it skipped.",
            "files": [
              "build-logic/src/main/kotlin/bottools.published-library.gradle.kts"
            ],
            "check": "`BuildLogicPluginsGatingTest` pins the skip after `configure(KotlinJvm(` in `./gradlew -p build-logic gatingTest`",
            "link": "plan.md#64-the-convention"
          },
          {
            "id": "s2.c",
            "what": "Rewrite the script's header comment and the comment of its checks region so they name the skip and the four checks of what is published.",
            "files": [
              "build-logic/src/main/kotlin/bottools.published-library.gradle.kts"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#64-the-convention"
          }
        ],
        "tests": [
          "gating — `BuildLogicPluginsGatingTest` (extended): the by-name skip of the three variants stands after `configure(KotlinJvm(`",
          "integration — `TestFixturesSkipIntegrationTest` (new): in both plugin orders the `.module` file holds no fixtures variant or capability and the POM no fixtures dependency, while the fixtures still compile and their jar builds"
        ],
        "risks": [
          "Moving the callback above `configure(KotlinJvm(…))` breaks the order in which a module applies `java-test-fixtures` before the convention: the gating case pins its place, and the skip's proof runs both orders",
          "A later Gradle or publishing-plugin release that adds a fourth fixtures variant is not skipped: the check fails on it, and the fix is one more name in the skip"
        ],
        "source": "plan.md §5.2, §6.4",
        "link": "plan.md#64-the-convention"
      },
      "considered": null,
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`bottools.published-library` skips `testFixturesApiElements`, `testFixturesRuntimeElements` and `testFixturesSourcesElements` of the `java` component in every module that applies `java-test-fixtures`, and `BuildLogicPluginsGatingTest` pins the skip.",
            "state": "as-planned"
          },
          {
            "text": "Each variant is looked up by name with `findByName`, so one that is absent is passed over.",
            "state": "as-planned"
          },
          {
            "text": "The skip's callback is registered after the publication is configured, so it runs after the publishing plugin's own; the skip proof passes in either order of the two plugins.",
            "state": "as-planned"
          },
          {
            "text": "The convention has no opt-out: no property or extension lets a module keep its fixtures variants.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "module-metadata-check",
      "group": "Build",
      "name": "The check of the `.module` file for test fixtures",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic`: `bottools.published-library`, joined to `check`",
      "gap": {
        "kind": "missing",
        "summary": "No check fails when test fixtures reach a publication. With the variants published, `verifyJavaFloor` and `verifyReleasableMetadata` count four library variants instead of two and pass, and the logging-backend check and the umbrella's jar checks pass too.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:104` — the checks joined to `check`, none of which reads a test-fixtures variant",
          "`../research/contract-suite-packaging.md:121` — without the skip the fixtures reach the `.module` file and the POM, and no gate fails"
        ],
        "source": "../architecture.md §7.11",
        "link": "../architecture.md#711-build-changes"
      },
      "options": [
        {
          "id": "fail-on-fixtures-variant",
          "name": "A new check that fails on any test-fixtures variant or capability in a generated `.module` file",
          "verdict": "accepted",
          "why": "Without the skip every existing check still passes, so only a check of its own makes \"nothing of the fixtures is published\" a gate.",
          "source": "../architecture.md §7.11",
          "link": "../architecture.md#711-build-changes"
        },
        {
          "id": "existing-checks-alone",
          "name": "The skip alone, trusting the existing checks of what is published",
          "verdict": "declined",
          "why": "With the fixtures published, the Java floor and releasable-metadata checks count the extra variants and pass, and the other checks never read them.",
          "source": "../research/contract-suite-packaging.md F4",
          "link": "../research/contract-suite-packaging.md"
        },
        {
          "id": "library-variants-only",
          "name": "Reading the library variants alone, as `verifyReleasableMetadata` does",
          "verdict": "declined",
          "why": "The fixtures' sources variant is a documentation variant, so a read of the library variants alone would pass it.",
          "source": "plan.md §1",
          "link": "plan.md#1-requirements"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyNoPublishedTestFixtures` fails on a variant whose name starts with `testFixtures` in a generated `.module` file.",
            "ref": "plan.md#61-the-scan",
            "excerpt": {
              "ref": "plan.md#61-the-scan",
              "heading": "6.1 The scan",
              "paragraph": "Stage s1. `build-logic/src/main/kotlin/TestFixturesScan.kt` (new, default package):",
              "hash": "c6b7292baa31"
            }
          },
          {
            "text": "It fails on a capability whose name ends with `-test-fixtures` as well.",
            "ref": "plan.md#61-the-scan",
            "excerpt": {
              "ref": "plan.md#61-the-scan",
              "heading": "6.1 The scan",
              "paragraph": "Stage s1. `build-logic/src/main/kotlin/TestFixturesScan.kt` (new, default package):",
              "hash": "c6b7292baa31"
            }
          },
          {
            "text": "It joins `check` in every published module.",
            "ref": "plan.md#64-the-convention",
            "excerpt": {
              "ref": "plan.md#64-the-convention",
              "heading": "6.4 The convention",
              "paragraph": "Stage s2. `bottools.published-library.gradle.kts`:",
              "hash": "2ffb896f1a8a"
            }
          },
          {
            "text": "Every task that publishes a publication runs it first.",
            "ref": "plan.md#64-the-convention",
            "excerpt": {
              "ref": "plan.md#64-the-convention",
              "heading": "6.4 The convention",
              "paragraph": "Stage s2. `bottools.published-library.gradle.kts`:",
              "hash": "2ffb896f1a8a"
            }
          },
          {
            "text": "A module with no variant to read fails it instead of passing.",
            "ref": "plan.md#62-the-task",
            "excerpt": {
              "ref": "plan.md#62-the-task",
              "heading": "6.2 The task",
              "paragraph": "Stage s1. `build-logic/src/main/kotlin/VerifyNoPublishedTestFixtures.kt` (new):",
              "hash": "448511fe38c6"
            }
          }
        ],
        "defense": "With the fixtures published every existing check still passes, so only a check of its own makes \"nothing of the fixtures is published\" a gate. It reads every variant of each generated `.module` file and fails on a name or a capability, so it also catches a variant the by-name skip does not reach. It follows the three existing checks of what is published: a pure scan that returns a `Result`, a task that turns a failure into a `GradleException` and lists at most 20 findings, and a failure when there is nothing to check.",
        "steps": [
          {
            "id": "s1.a",
            "what": "Write `TestFixturesScan.kt`: `FixturesScan`, its counts and findings, and the pure `TestFixturesScan`, which reads one `.module` file into a `Result`.",
            "files": [
              "build-logic/src/main/kotlin/TestFixturesScan.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/TestFixturesScanComponentTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/TestFixturesScanDeterministicTest.kt"
            ],
            "check": "`TestFixturesScanComponentTest` and `TestFixturesScanDeterministicTest` pass",
            "link": "plan.md#61-the-scan"
          },
          {
            "id": "s1.b",
            "what": "Write the `VerifyNoPublishedTestFixtures` task: the metadata files in, a one-line report out, and a `GradleException` that names each finding and the fix.",
            "files": [
              "build-logic/src/main/kotlin/VerifyNoPublishedTestFixtures.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyNoPublishedTestFixturesComponentTest.kt"
            ],
            "check": "`VerifyNoPublishedTestFixturesComponentTest` passes",
            "link": "plan.md#62-the-task"
          },
          {
            "id": "s1.c",
            "what": "Add the task's name and `registerVerifyNoPublishedTestFixtures` to `BotToolsBuild.kt`, fed by every module-metadata task of the module.",
            "files": [
              "build-logic/src/main/kotlin/BotToolsBuild.kt"
            ],
            "check": "the registration cases of `VerifyNoPublishedTestFixturesComponentTest` pass",
            "link": "plan.md#63-the-registration"
          },
          {
            "id": "s2.b",
            "what": "Register the check in the convention, run it before every task that publishes a publication, and join it to `check`.",
            "files": [
              "build-logic/src/main/kotlin/bottools.published-library.gradle.kts"
            ],
            "check": "`BuildLogicPluginsGatingTest` passes, and `./gradlew verifyNoPublishedTestFixtures` passes in the six modules",
            "link": "plan.md#64-the-convention"
          }
        ],
        "tests": [
          "component — `TestFixturesScanComponentTest` (new): clean metadata, the six findings of the unskipped metadata, a documentation variant read, a fixtures name and a fixtures capability each found, look-alike names passing, a file that cannot be read",
          "component — `VerifyNoPublishedTestFixturesComponentTest` (new): the passing report, a failure on a finding, on no variant and on an unreadable file, the listing capped at 20, and the registration",
          "deterministic — `TestFixturesScanDeterministicTest` (new): the two constants and the finding lines as an input-to-output table",
          "integration — `VerifyNoPublishedTestFixturesIntegrationTest` (new): a feature named `testFixtures…` and one with a `…-test-fixtures` capability fail the check and `check`, and stop `publishToMavenLocal`"
        ],
        "risks": [
          "A variant named `testFixtures…` for another purpose fails the check: the convention reserves the prefix and the capability suffix for test fixtures, and `CONTRIBUTING.md` says so",
          "A variant named otherwise, whose capability does not end in `-test-fixtures`, passes the check whatever it holds",
          "A module that generates no module metadata fails with \"no variant to verify\" rather than passing silently",
          "No release to Maven Central is exercised: the hook is proved on `publishToMavenLocal`, a task of the same class"
        ],
        "source": "plan.md §6.1 to §6.4",
        "link": "plan.md#61-the-scan"
      },
      "considered": null,
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`TestFixturesScan` reports a variant whose name starts with `testFixtures` in a generated `.module` file, and `verifyNoPublishedTestFixtures` fails on it; further tests pin how its findings are listed: a variant with no name, exactly 20 findings with no count line, and several files in the order of their paths.",
            "state": "amended",
            "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8",
            "excerpt": {
              "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8",
              "heading": "4.2 The tests pin cases beyond the tables of plan §8",
              "paragraph": "Departs from: the tables of `plan.md` §8.1, §8.2, §8.3, §8.4 and §8.5, which list the behaviours each class locks down, and §8.1, which names no test class for `SampleProject`. · As built: the classes also pin: · `TestFixturesScanComponentTest`: entries of a `variants` list that are not objects are dropped and not counted, and the failure for a file that is not JSON carries the parser's own words for the problem (`not parse properly`); · `TestFixturesScanDeterministicTest`: `findingsOf` renders a variant with no name as `'null'`, and a capability with no group or version as …",
              "hash": "ca9f8061e0f9"
            }
          },
          {
            "text": "It reports a variant carrying a capability whose name ends with `-test-fixtures` as well, and the task fails on it; a further test pins how a capability with no group or version is reported.",
            "state": "amended",
            "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8",
            "excerpt": {
              "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8",
              "heading": "4.2 The tests pin cases beyond the tables of plan §8",
              "paragraph": "Departs from: the tables of `plan.md` §8.1, §8.2, §8.3, §8.4 and §8.5, which list the behaviours each class locks down, and §8.1, which names no test class for `SampleProject`. · As built: the classes also pin: · `TestFixturesScanComponentTest`: entries of a `variants` list that are not objects are dropped and not counted, and the failure for a file that is not JSON carries the parser's own words for the problem (`not parse properly`); · `TestFixturesScanDeterministicTest`: `findingsOf` renders a variant with no name as `'null'`, and a capability with no group or version as …",
              "hash": "ca9f8061e0f9"
            }
          },
          {
            "text": "The convention registers the task in every published module and joins it to `check`; it passes in all six modules of the repository.",
            "state": "as-planned"
          },
          {
            "text": "Every `AbstractPublishToMaven` task depends on it beside `verifyReleasableMetadata`, so it runs before each publication.",
            "state": "as-planned"
          },
          {
            "text": "A metadata file with no `variants` list, or a module whose files hold no variant, fails the task instead of passing; further tests pin that entries of `variants` that are not objects are dropped and not counted, that a file that is not JSON fails with the parser's own words, and that a file that cannot be read fails with the scan's own failure as its cause.",
            "state": "amended",
            "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8",
            "excerpt": {
              "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8",
              "heading": "4.2 The tests pin cases beyond the tables of plan §8",
              "paragraph": "Departs from: the tables of `plan.md` §8.1, §8.2, §8.3, §8.4 and §8.5, which list the behaviours each class locks down, and §8.1, which names no test class for `SampleProject`. · As built: the classes also pin: · `TestFixturesScanComponentTest`: entries of a `variants` list that are not objects are dropped and not counted, and the failure for a file that is not JSON carries the parser's own words for the problem (`not parse properly`); · `TestFixturesScanDeterministicTest`: `findingsOf` renders a variant with no name as `'null'`, and a capability with no group or version as …",
              "hash": "ca9f8061e0f9"
            }
          }
        ],
        "changes": [
          {
            "what": "The tests of the scan and the task pin cases the plan's test tables do not list: how findings are listed and reported, entries of `variants` that are not objects, a file that is not JSON, and the cause of a \"cannot read\" failure.",
            "why": "Quality Review 1 asked for these cases in its test findings, and the remediation's test fixes added them to the component and deterministic sets.",
            "when": "Quality Review 1",
            "ref": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "detekt-fixtures-excludes",
      "group": "Build",
      "name": "The `testFixtures` excludes in detekt's configuration",
      "system": "build-and-ci-skeleton",
      "where": "`config/detekt/detekt.yml`",
      "gap": {
        "kind": "risk",
        "summary": "detekt would treat test fixtures as main code. Its default excludes for test code name `**/test/**` and not `**/testFixtures/**`, so backtick test names, a suite class's many test methods and its literals fail `FunctionNaming`, `TooManyFunctions` and `MagicNumber` once a module has fixtures, and the build's configuration restates none of those excludes.",
        "evidence": [
          "`config/detekt/detekt.yml:1` — only the overrides, none of them for the rules test code trips",
          "`../research/contract-suite-packaging.md:156` — detekt registers `detektTestFixtures` on `check`, and its default config does not treat fixtures as test code"
        ],
        "source": "../research/README.md, The contract suite",
        "link": "../research/README.md#the-contract-suite"
      },
      "options": [
        {
          "id": "restate-excludes-with-fixtures",
          "name": "`**/testFixtures/**` added to the excludes of the rules that test code trips, their default lists restated",
          "verdict": "accepted",
          "why": "A list in `config/detekt/detekt.yml` replaces the default one, so each rule's defaults are restated with the fixtures path; `detektTestFixtures` joins `check` through the convention's by-name wiring, unchanged.",
          "source": "../architecture.md §7.11",
          "link": "../architecture.md#711-build-changes"
        },
        {
          "id": "research-rule-list",
          "name": "The rules the phase research lists for the exemption",
          "verdict": "declined",
          "why": "It names `StringLiteralDuplication` and `LateinitUsage`, inactive at detekt 2.0.0-alpha.6, and leaves out `InstanceOfCheckForException`, `ForEachOnRange` and `SpreadOperator`, which are active and carry detekt's test paths.",
          "source": "consequences.md §2.3",
          "link": "consequences.md#23-documents-and-boards"
        },
        {
          "id": "exempt-guards-too",
          "name": "Exempting test fixtures from the two source guards and `SuspendFunSwallowedCancellation` as well",
          "verdict": "declined",
          "why": "Test fixtures are held to what test sources are held to, and to those three; a seed in test fixtures proves each still reports there.",
          "source": "plan.md §4",
          "link": "plan.md#no-exemption-of-the-two-source-guards-or-of-the-swallowed-cancellation-rule-for-fixtures"
        },
        {
          "id": "exempt-inactive-rules",
          "name": "Exempting the six inactive rules that carry detekt's test paths too",
          "verdict": "declined",
          "why": "They are inactive, so no finding needs the exemption; a rule that becomes active joins the list with the change that activates it.",
          "source": "plan.md §4",
          "link": "plan.md#no-exemption-of-the-six-inactive-rules"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`FunctionNaming`, `TooManyFunctions`, `MagicNumber`, `UnsafeCallOnNullableType`, `ThrowingExceptionsWithoutMessageOrCause`, `TooGenericExceptionCaught`, `InstanceOfCheckForException`, `ForEachOnRange` and `SpreadOperator` leave `src/testFixtures` alone.",
            "ref": "plan.md#53-what-the-detekt-exemption-is",
            "excerpt": {
              "ref": "plan.md#53-what-the-detekt-exemption-is",
              "heading": "5.3 What the detekt exemption is",
              "paragraph": "The fixtures are test code that sits in a source set detekt's defaults do not name. After this change `src/testFixtures` is exempt from exactly the rules `src/test` is exempt from, at their defaults, plus the dispatcher rule's exemption, which the repository grants `src/test` alone today; and it is held to everything else, the two source guards and `SuspendFunSwallowedCancellation` included.",
              "hash": "93d265ec5128"
            }
          },
          {
            "text": "Each of the nine restates detekt's default list and ends with `**/testFixtures/**`.",
            "ref": "plan.md#66-the-detekt-file-its-copy-and-its-pins",
            "excerpt": {
              "ref": "plan.md#66-the-detekt-file-its-copy-and-its-pins",
              "heading": "6.6 The detekt file, its copy and its pins",
              "paragraph": "Stage s6.",
              "hash": "cf944c2cc5e4"
            }
          },
          {
            "text": "`InjectDispatcher` leaves `**/src/testFixtures/**` alone beside `**/src/test/**`.",
            "ref": "plan.md#66-the-detekt-file-its-copy-and-its-pins",
            "excerpt": {
              "ref": "plan.md#66-the-detekt-file-its-copy-and-its-pins",
              "heading": "6.6 The detekt file, its copy and its pins",
              "paragraph": "Stage s6.",
              "hash": "cf944c2cc5e4"
            }
          },
          {
            "text": "Neither source guard gets an exemption for test fixtures.",
            "ref": "plan.md#no-exemption-of-the-two-source-guards-or-of-the-swallowed-cancellation-rule-for-fixtures",
            "excerpt": {
              "ref": "plan.md#no-exemption-of-the-two-source-guards-or-of-the-swallowed-cancellation-rule-for-fixtures",
              "heading": "No exemption of the two source guards, or of the swallowed-cancellation rule, for fixtures",
              "paragraph": "`ForbiddenMethodCall` and `ForbiddenImport` get no `excludes`, and `SuspendFunSwallowedCancellation` stays active on `detektTestFixtures`. The fixtures are held to what test sources are held to, and to those three (#64's plan §11).",
              "hash": "b105d77241c3"
            }
          },
          {
            "text": "`SuspendFunSwallowedCancellation` stays active on `detektTestFixtures`.",
            "ref": "plan.md#no-exemption-of-the-two-source-guards-or-of-the-swallowed-cancellation-rule-for-fixtures",
            "excerpt": {
              "ref": "plan.md#no-exemption-of-the-two-source-guards-or-of-the-swallowed-cancellation-rule-for-fixtures",
              "heading": "No exemption of the two source guards, or of the swallowed-cancellation rule, for fixtures",
              "paragraph": "`ForbiddenMethodCall` and `ForbiddenImport` get no `excludes`, and `SuspendFunSwallowedCancellation` stays active on `detektTestFixtures`. The fixtures are held to what test sources are held to, and to those three (#64's plan §11).",
              "hash": "b105d77241c3"
            }
          },
          {
            "text": "The six inactive rules that carry detekt's test paths get no exemption.",
            "ref": "plan.md#no-exemption-of-the-six-inactive-rules",
            "excerpt": {
              "ref": "plan.md#no-exemption-of-the-six-inactive-rules",
              "heading": "No exemption of the six inactive rules",
              "paragraph": "`StringLiteralDuplication`, `LateinitUsage`, `KDocReferencesNonPublicProperty`, `UndocumentedPublicClass`, `UndocumentedPublicFunction` and `UndocumentedPublicProperty` carry detekt's test paths too, and are inactive, so no finding needs the exemption. A rule that becomes active joins the list with the change that activates it (§9).",
              "hash": "b804bc692434"
            }
          },
          {
            "text": "The sample projects' copy of the configuration stays equal to the file.",
            "ref": "plan.md#66-the-detekt-file-its-copy-and-its-pins",
            "excerpt": {
              "ref": "plan.md#66-the-detekt-file-its-copy-and-its-pins",
              "heading": "6.6 The detekt file, its copy and its pins",
              "paragraph": "Stage s6.",
              "hash": "cf944c2cc5e4"
            }
          }
        ],
        "defense": "Test fixtures are test code in a source set detekt's defaults do not name, so after the change they are exempt from exactly the rules test sources are exempt from, plus the dispatcher rule the repository already loosens for tests, and held to everything else. A list set in the file replaces detekt's default one, so each of the nine restates the eight default test paths before the new entry. The nine are the active rules among the fifteen that carry detekt's test paths.",
        "steps": [
          {
            "id": "s6.a",
            "what": "Rewrite `config/detekt/detekt.yml`: its header, the nine restated lists ending in `**/testFixtures/**`, and the dispatcher entry, keeping the one `style:` block and the `coroutines:` block first.",
            "files": [
              "config/detekt/detekt.yml"
            ],
            "check": "`./gradlew detekt detektMain detektTest --continue` passes",
            "link": "plan.md#66-the-detekt-file-its-copy-and-its-pins"
          },
          {
            "id": "s6.b",
            "what": "Make the sample projects' copy of the configuration, `SampleProject.DETEKT_CONFIG`, equal to the file.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt"
            ],
            "check": "the copy's equality in `./gradlew -p build-logic gatingTest`",
            "link": "plan.md#66-the-detekt-file-its-copy-and-its-pins"
          },
          {
            "id": "s6.c",
            "what": "Pin the dispatcher entry, the nine lists, the ten `testFixtures` entries and the single `style:` key in `RootScriptsAgreementGatingTest`.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#66-the-detekt-file-its-copy-and-its-pins"
          }
        ],
        "tests": [
          "gating — `RootScriptsAgreementGatingTest` (extended): the dispatcher entry; each of the nine lists exactly detekt's test paths plus `**/testFixtures/**`; `testFixtures` in ten rules and no other; one `style:` key; the copy equal to the file"
        ],
        "risks": [
          "`**/testFixtures/**` matches a directory of that name anywhere in a path, so a package named `testFixtures` in main sources would be exempt from the nine; none exists, and the gating test pins the ten entries",
          "The sample projects' copy of the configuration can drift from the file: the gating equality is its only protection",
          "detekt is pinned at 2.0.0-alpha.6, and alpha.7 moves rules between rule sets, which would move a key of the nine; a misspelled key fails at configuration load",
          "A rule that becomes active, by a detekt bump or in this file, needs the exemption added with the change that activates it"
        ],
        "source": "plan.md §5.3, §6.6",
        "link": "plan.md#53-what-the-detekt-exemption-is"
      },
      "considered": null,
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`config/detekt/detekt.yml` leaves `src/testFixtures` alone in the nine rules: `FunctionNaming`, `TooManyFunctions`, `MagicNumber`, `UnsafeCallOnNullableType`, `ThrowingExceptionsWithoutMessageOrCause`, `TooGenericExceptionCaught`, `InstanceOfCheckForException`, `ForEachOnRange` and `SpreadOperator`.",
            "state": "as-planned"
          },
          {
            "text": "Each of the nine restates detekt's eight test paths, keeps any other default entry (`MagicNumber`'s `**/*.kts`) and ends with `**/testFixtures/**`.",
            "state": "as-planned"
          },
          {
            "text": "`InjectDispatcher` excludes `**/src/testFixtures/**` beside `**/src/test/**`.",
            "state": "as-planned"
          },
          {
            "text": "Neither source guard has an `excludes`, and seeds in test fixtures still fail `detektTestFixtures` on both.",
            "state": "as-planned"
          },
          {
            "text": "`SuspendFunSwallowedCancellation` stays active, and a swallowed cancellation in test fixtures still fails `detektTestFixtures`.",
            "state": "as-planned"
          },
          {
            "text": "The six inactive rules that carry detekt's test paths are left as they were, with no exemption.",
            "state": "as-planned"
          },
          {
            "text": "The sample projects' copy of the configuration equals the file, and `RootScriptsAgreementGatingTest` pins the ten entries and the single `style` key.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "sample-project-proofs",
      "group": "Tests",
      "name": "The proofs on sample projects",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic` test sets",
      "gap": {
        "kind": "missing",
        "summary": "No build-logic test applies `java-test-fixtures`. The existing gates are each proved on generated sample projects, and none of those projects has test fixtures, so nothing shows the skip, the new check or the excludes working.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/ReleasableMetadataIntegrationTest.kt:67` — a gate proved on a sample project of published-library modules",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/ModuleMetadataComponentTest.kt:132` — the build-logic tests name a test-fixtures variant only as one a module file lacks"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "prove-on-sample-projects",
          "name": "Each change proved on sample projects, as the existing gates are",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A nested build proves the skip in both plugin orders, with the fixtures still compiled and packaged.",
            "ref": "plan.md#67-the-proofs-of-the-skip-and-the-check",
            "excerpt": {
              "ref": "plan.md#67-the-proofs-of-the-skip-and-the-check",
              "heading": "6.7 The proofs of the skip and the check",
              "paragraph": "Stage s4. Every class is `@TestInstance(PER_CLASS)` with private `workspace` and `appendedTo` helpers, runs its builds in `@BeforeAll` through `NestedBuild.run` and closes its workspaces in `@AfterAll`, in the regions `setup`, `cases` and `fixtures`, as `ReleasableMetadataIntegrationTest` does. The first nested-build run needs the network.",
              "hash": "cab60c94612f"
            }
          },
          {
            "text": "A nested build proves that a fixtures name or capability that reaches a `.module` file fails the check and keeps the module from being published.",
            "ref": "plan.md#67-the-proofs-of-the-skip-and-the-check",
            "excerpt": {
              "ref": "plan.md#67-the-proofs-of-the-skip-and-the-check",
              "heading": "6.7 The proofs of the skip and the check",
              "paragraph": "Stage s4. Every class is `@TestInstance(PER_CLASS)` with private `workspace` and `appendedTo` helpers, runs its builds in `@BeforeAll` through `NestedBuild.run` and closes its workspaces in `@AfterAll`, in the regions `setup`, `cases` and `fixtures`, as `ReleasableMetadataIntegrationTest` does. The first nested-build run needs the network.",
              "hash": "cab60c94612f"
            }
          },
          {
            "text": "A nested build proves each of the nine exemptions with a seed reported in main sources and passed in test fixtures.",
            "ref": "plan.md#68-the-detekt-proofs",
            "excerpt": {
              "ref": "plan.md#68-the-detekt-proofs",
              "heading": "6.8 The detekt proofs",
              "paragraph": "Stage s7. Each seed is `internal` and is named after its file, so a seed in `src/main` and its twin in `src/testFixtures` never redeclare one another (the fixtures compile against `main`'s classes), and no other rule meets it; each file ends with a line break. Every project turns detekt's debug output on, appended to the module script as the existing classes do, and every class keeps its assertion that no output holds \"compiler errors found during analysis\", because `UnsafeCallOnNullableType`, `InstanceOfCheckForException` and `SpreadOperator` need type resolution and an unresolved call …",
              "hash": "60345a7e891f"
            }
          },
          {
            "text": "Seeds in test fixtures prove that both source guards and `SuspendFunSwallowedCancellation` still report there.",
            "ref": "plan.md#68-the-detekt-proofs",
            "excerpt": {
              "ref": "plan.md#68-the-detekt-proofs",
              "heading": "6.8 The detekt proofs",
              "paragraph": "Stage s7. Each seed is `internal` and is named after its file, so a seed in `src/main` and its twin in `src/testFixtures` never redeclare one another (the fixtures compile against `main`'s classes), and no other rule meets it; each file ends with a line break. Every project turns detekt's debug output on, appended to the module script as the existing classes do, and every class keeps its assertion that no output holds \"compiler errors found during analysis\", because `UnsafeCallOnNullableType`, `InstanceOfCheckForException` and `SpreadOperator` need type resolution and an unresolved call …",
              "hash": "60345a7e891f"
            }
          },
          {
            "text": "A dispatcher named in test fixtures is proved not to be reported.",
            "ref": "plan.md#68-the-detekt-proofs",
            "excerpt": {
              "ref": "plan.md#68-the-detekt-proofs",
              "heading": "6.8 The detekt proofs",
              "paragraph": "Stage s7. Each seed is `internal` and is named after its file, so a seed in `src/main` and its twin in `src/testFixtures` never redeclare one another (the fixtures compile against `main`'s classes), and no other rule meets it; each file ends with a line break. Every project turns detekt's debug output on, appended to the module script as the existing classes do, and every class keeps its assertion that no output holds \"compiler errors found during analysis\", because `UnsafeCallOnNullableType`, `InstanceOfCheckForException` and `SpreadOperator` need type resolution and an unresolved call …",
              "hash": "60345a7e891f"
            }
          },
          {
            "text": "The Maven Local publication and the configuration-cache reuse are proved with a module that applies `java-test-fixtures`.",
            "ref": "plan.md#85-end-to-end-and-nonfunctional-sets",
            "excerpt": {
              "ref": "plan.md#85-end-to-end-and-nonfunctional-sets",
              "heading": "8.5 End-to-end and nonfunctional sets",
              "paragraph": "",
              "hash": "732e62009f42"
            }
          }
        ],
        "defense": "Every existing gate is proved on generated sample projects, and none of them has test fixtures. A factory that gives a module `java-test-fixtures` before or after its convention plugin lets each change be proved as the gates are: the skip in both orders, the check on two features the skip does not reach, each exemption against its twin in main sources, and the rules still held by a seed in test fixtures.",
        "steps": [
          {
            "id": "s3.a",
            "what": "Add `SampleProject.withTestFixtures` and `FixturesOrder`, which give a sample module `java-test-fixtures` before or after its convention plugin, with a fixtures dependency and a fixture class.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt"
            ],
            "check": "the proofs that use it pass",
            "link": "plan.md#65-the-sample-projects-support"
          },
          {
            "id": "s4",
            "what": "Write the proofs of the skip and the check, and extend the Maven Local publication and the configuration-cache reuse to a module with test fixtures.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/TestFixturesSkipIntegrationTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt"
            ],
            "check": "`./gradlew -p build-logic integrationTest`, `e2eTest` and `nonfunctionalTest` with the classes §8.7 names",
            "link": "plan.md#67-the-proofs-of-the-skip-and-the-check"
          },
          {
            "id": "s7",
            "what": "Write the proof of the nine exemptions, and seed test fixtures in the four detekt classes: the dispatcher rule, the call ban, the import guard and the swallowed-cancellation rule.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektTestFixturesExemptionsIntegrationTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt"
            ],
            "check": "`./gradlew -p build-logic integrationTest` with the detekt classes §8.7 names",
            "link": "plan.md#68-the-detekt-proofs"
          }
        ],
        "tests": [
          "integration — `TestFixturesSkipIntegrationTest` (new): the skip in both plugin orders, with the fixtures compiled and packaged",
          "integration — `VerifyNoPublishedTestFixturesIntegrationTest` (new): a fixtures name and a fixtures capability past the skip fail the check, fail `check` and stop `publishToMavenLocal`",
          "integration — `DetektTestFixturesExemptionsIntegrationTest` (new): each of the nine seeds reported in main sources and passed in test fixtures",
          "integration — `DetektLoosenedRulesIntegrationTest`, `DetektForbiddenMethodCallIntegrationTest`, `DetektForbiddenImportIntegrationTest` and `DetektSuspendFunSwallowedCancellationIntegrationTest` (extended): a dispatcher named in test fixtures not reported; `mapCatching`, a `java.time.Instant` import in `bottools-core` and a swallowed cancellation in test fixtures each reported",
          "e2e — `PublishToMavenLocalEndToEndTest` (extended): a module with test fixtures publishes the five files of any module and none of the fixtures",
          "nonfunctional — `ConfigurationCacheReuseNonFunctionalTest` (extended): `check` and `publishToMavenLocal` store and reuse their configuration-cache entry in a build where one module has test fixtures"
        ],
        "risks": [
          "The seeds rest on rule triggers read from the rules' sources, not yet run: a seed reported by a second rule fails for the wrong reason, so each case asserts both the rule and the file",
          "If the Kotlin plugin creates no fixtures compilation when `java-test-fixtures` is applied before the convention, the skip's proof still holds and the fixtures' own assertions apply to the other module alone",
          "No sample consumes one module's test fixtures from another: that such a dependency still resolves under the skip rests on the phase research",
          "Four new nested-build workspaces lengthen the build-logic tests by a few minutes each, and the first run needs the network"
        ],
        "source": "plan.md §6.5, §6.7, §6.8, §8",
        "link": "plan.md#67-the-proofs-of-the-skip-and-the-check"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "In the check proof's publish build, the metadata check of the two seeded modules is up to date rather than run again, and the case accepts either outcome.",
            "why": "The `check` build before it already ran and passed `verifyReleasableMetadata` on the same metadata. Both outcomes mean the metadata check passed, so the fixtures check alone still holds the two publications back.",
            "when": "stage s4",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "The configuration-cache reuse test pins that the new check and the fixtures' detekt task are in the build's task graph, and that the check is up to date on reuse; the publication's graph holds no detekt task, so none is asserted there.",
            "why": "Quality Review 1 asked for this case in its test findings; it goes beyond the plan's tables of the nonfunctional set.",
            "when": "Quality Review 1",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "The skip proof's case for the fixtures jar is named `the fixtures exist - their jar builds` rather than with a colon.",
            "why": "Kotlin does not allow `:` in a backticked JVM name.",
            "when": "stage s4",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "The case for the rule's compliant shape in test fixtures asserts that no finding line names `CompliantInFixtures.kt`, rather than that no line does.",
            "why": "The sample turns detekt's debug output on, and detekt then prints its own command line, which lists every file it reads, that file among them.",
            "when": "stage s7",
            "ref": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "text": "`TestFixturesSkipIntegrationTest`, on a sample module given `java-test-fixtures` before or after its convention plugin (`SampleProject.withTestFixtures`, `FixturesOrder`), shows a `.module` file and a POM free of the fixtures, the fixtures compiled and packaged, and `check` passing with `detektTestFixtures`; its case for the fixtures jar is named `the fixtures exist - their jar builds`, since Kotlin allows no `:` in a backticked name.",
            "state": "amended",
            "ref": "final-implementation.md#44-a-case-name-has-a-dash-for-the-plans-colon",
            "excerpt": {
              "ref": "final-implementation.md#44-a-case-name-has-a-dash-for-the-plans-colon",
              "heading": "4.4 A case name has a dash for the plan's colon",
              "paragraph": "Departs from: `plan.md` §6.7, `TestFixturesSkipIntegrationTest`, case `the fixtures exist: their jar builds`. · As built: the case is named `the fixtures exist - their jar builds`. · Reasoning: a colon is not allowed in a backticked function name on the JVM, so the plan's name does not compile. · What that part of the plan was based on: nothing outside the plan; the name is the plan's own.",
              "hash": "96c344f0973d"
            }
          },
          {
            "text": "`VerifyNoPublishedTestFixturesIntegrationTest` shows a feature named like the fixtures and one carrying their capability each failing `verifyNoPublishedTestFixtures` and kept from publication; in its publish build the metadata check of the two seeded modules is up to date after the `check` build, and the case accepts either outcome.",
            "state": "amended",
            "ref": "final-implementation.md#41-the-metadata-check-is-up-to-date-in-the-publish-build-of-the-check-proof",
            "excerpt": {
              "ref": "final-implementation.md#41-the-metadata-check-is-up-to-date-in-the-publish-build-of-the-check-proof",
              "heading": "4.1 The metadata check is up to date in the publish build of the check proof",
              "paragraph": "Departs from: `plan.md` §6.7, `VerifyNoPublishedTestFixturesIntegrationTest`, case `check fails and no seeded module is published`, which has the publish build's `:named:verifyReleasableMetadata` and `:capable:verifyReleasableMetadata` SUCCESS. · As built: the two tasks are `UP_TO_DATE` in the publish build, and the case accepts SUCCESS or `UP_TO_DATE`. · Reasoning: the `check` build before it ran and passed them on the same metadata, so Gradle does not run them again. Either outcome means the metadata check passed, so the fixtures check alone still holds the two publications back. · What …",
              "hash": "73c552bc1a1e"
            }
          },
          {
            "text": "`DetektTestFixturesExemptionsIntegrationTest` shows each of the nine seeds reported by its rule in main sources and passing `detektTestFixtures` in test fixtures.",
            "state": "as-planned"
          },
          {
            "text": "The extended `DetektForbiddenMethodCallIntegrationTest`, `DetektForbiddenImportIntegrationTest` and `DetektSuspendFunSwallowedCancellationIntegrationTest` show `mapCatching` and `recoverCatching`, a `java.time.Instant` import in `bottools-core` and a swallowed cancellation in test fixtures each failing `detektTestFixtures`; the rule's compliant shape in test fixtures passes, no finding line naming its file.",
            "state": "amended",
            "ref": "final-implementation.md#43-the-compliant-shape-in-test-fixtures-is-checked-against-the-finding-lines",
            "excerpt": {
              "ref": "final-implementation.md#43-the-compliant-shape-in-test-fixtures-is-checked-against-the-finding-lines",
              "heading": "4.3 The compliant shape in test fixtures is checked against the finding lines",
              "paragraph": "Departs from: `plan.md` §6.8, `DetektSuspendFunSwallowedCancellationIntegrationTest`, case `the rule's compliant shape passes in test fixtures`, which asserts that no line names `CompliantInFixtures.kt`. · As built: the case asserts that no finding line, one starting `e: `, names it, whatever the rule. · Reasoning: the sample turns detekt's debug output on, and detekt then prints its own command line, `java -jar detekt-cli-2.0.0-alpha.6-all.jar --input …`, which lists every file it reads, `CompliantInFixtures.kt` among them. · What that part of the plan was based on: the rule's compliant …",
              "hash": "dce2050fd19e"
            }
          },
          {
            "text": "The extended `DetektLoosenedRulesIntegrationTest` shows a dispatcher named in test fixtures not reported.",
            "state": "as-planned"
          },
          {
            "text": "`PublishToMavenLocalEndToEndTest` and `ConfigurationCacheReuseNonFunctionalTest` pass with a module that applies `java-test-fixtures`; the reuse test also shows `verifyNoPublishedTestFixtures` run in the first `check` and publication and up to date in the second of each, and `detektTestFixtures` run in the first `check`.",
            "state": "amended",
            "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8",
            "excerpt": {
              "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8",
              "heading": "4.2 The tests pin cases beyond the tables of plan §8",
              "paragraph": "Departs from: the tables of `plan.md` §8.1, §8.2, §8.3, §8.4 and §8.5, which list the behaviours each class locks down, and §8.1, which names no test class for `SampleProject`. · As built: the classes also pin: · `TestFixturesScanComponentTest`: entries of a `variants` list that are not objects are dropped and not counted, and the failure for a file that is not JSON carries the parser's own words for the problem (`not parse properly`); · `TestFixturesScanDeterministicTest`: `findingsOf` renders a variant with no name as `'null'`, and a capability with no group or version as …",
              "hash": "ca9f8061e0f9"
            }
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "`README.md` and `CHANGELOG.md`",
      "system": "build-and-ci-skeleton",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Neither document names a convention for test fixtures. The changelog's unreleased additions list the build's checks of what is published with no word of test fixtures, and the README names none.",
        "evidence": [
          "`CHANGELOG.md:11` — the unreleased additions, none of them naming test fixtures",
          "`README.md:44` — the README sends publishing to `CONTRIBUTING.md` and names no test fixtures"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "update-for-what-it-adds",
          "name": "Both updated for what the unit adds",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` records the conventions for unpublished test fixtures under `[Unreleased]`.",
            "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
              "heading": "6.9 `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`",
              "paragraph": "Stage s8; R-135 requires the CHANGELOG and, where a README names the change, the README to move with it.",
              "hash": "8eb3124f2611"
            }
          },
          {
            "text": "`CONTRIBUTING.md` names `verifyNoPublishedTestFixtures` in its table of commands and in the `build` row.",
            "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
              "heading": "6.9 `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`",
              "paragraph": "Stage s8; R-135 requires the CHANGELOG and, where a README names the change, the README to move with it.",
              "hash": "8eb3124f2611"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains the coding rule that test fixtures stay out of every publication.",
            "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
              "heading": "6.9 `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`",
              "paragraph": "Stage s8; R-135 requires the CHANGELOG and, where a README names the change, the README to move with it.",
              "hash": "8eb3124f2611"
            }
          },
          {
            "text": "`CONTRIBUTING.md`'s detekt rule names the exemptions for test fixtures.",
            "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
              "heading": "6.9 `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`",
              "paragraph": "Stage s8; R-135 requires the CHANGELOG and, where a README names the change, the README to move with it.",
              "hash": "8eb3124f2611"
            }
          },
          {
            "text": "`README.md` stays as it is, since it names no build check, version or detekt rule.",
            "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#69-readmemd-changelogmd-and-contributingmd",
              "heading": "6.9 `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`",
              "paragraph": "Stage s8; R-135 requires the CHANGELOG and, where a README names the change, the README to move with it.",
              "hash": "8eb3124f2611"
            }
          }
        ],
        "defense": "No version moves, so the change is recorded under `[Unreleased]`. `CONTRIBUTING.md` holds the build's commands and coding rules, so it names the new check, the rule that test fixtures stay out of every publication and the detekt exemptions. `README.md` names no build check, version or detekt rule, so nothing it says becomes stale.",
        "steps": [
          {
            "id": "s8.a",
            "what": "Update `CONTRIBUTING.md`: the `build` row, a row for `verifyNoPublishedTestFixtures`, a coding rule for test fixtures and the extended detekt-file rule.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the four entries read as §6.9 sets them out",
            "link": "plan.md#69-readmemd-changelogmd-and-contributingmd"
          },
          {
            "id": "s8.b",
            "what": "Add one entry for the conventions for unpublished test fixtures under `[Unreleased]` and `### Added` in `CHANGELOG.md`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the entry reads as §6.9 sets it out",
            "link": "plan.md#69-readmemd-changelogmd-and-contributingmd"
          }
        ],
        "tests": [],
        "risks": [
          "The coding rule and the CHANGELOG entry are superseded when Phase 18 (#17) publishes the test fixtures"
        ],
        "source": "plan.md §6.9, §7",
        "link": "plan.md#69-readmemd-changelogmd-and-contributingmd"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`CHANGELOG.md` records the conventions for unpublished test fixtures under `[Unreleased]`, Added.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md` gains a row for `verifyNoPublishedTestFixtures` in its table of commands, and its `build` row names the test-fixtures check.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md` gains the coding rule that test fixtures stay out of every publication, with no per-module opt-out.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md`'s detekt rule names the exemptions for test fixtures in `InjectDispatcher` and the nine rules, with neither source guard exempted.",
            "state": "as-planned"
          },
          {
            "text": "`README.md` is unchanged.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "plugin-on-modules",
      "group": "Left for later",
      "name": "`java-test-fixtures` on a module",
      "system": "build-and-ci-skeleton",
      "where": "`bottools-core` · `bottools-http`",
      "gap": {
        "kind": "missing",
        "summary": "No module applies `java-test-fixtures`. Two will: `bottools-core` for the port contract suite and `bottools-http` for `FakeApiClient`, each with the first code that needs it.",
        "evidence": [
          "`../architecture.md:832` — `bottools-core` applies the plugin when the contract suite arrives, with the suite's `testFixturesApi` dependencies",
          "`../architecture.md:1086` — the HTTP call surface needs the unpublished-fixtures convention for `FakeApiClient`"
        ],
        "source": "../architecture.md §7.11",
        "link": "../architecture.md#711-build-changes"
      },
      "options": [
        {
          "id": "with-first-fixtures",
          "name": "Left to the units that bring fixtures: the keyed stores and the contract suite (unit 6) in `bottools-core`, and the HTTP call surface's `FakeApiClient` in `bottools-http`",
          "verdict": "accepted",
          "why": "This unit is build configuration only, and every other change lands with the first code that needs it.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "No module applies `java-test-fixtures` with this change.",
            "ref": "plan.md#no-module-applies-java-test-fixtures",
            "excerpt": {
              "ref": "plan.md#no-module-applies-java-test-fixtures",
              "heading": "No module applies `java-test-fixtures`",
              "paragraph": "`bottools-core` applies it with the contract suite in #69, and `bottools-http` with `FakeApiClient` in #8 (architecture §7.8, §7.11). This unit adds no source under any module's `src/testFixtures`, no `testFixtures…` dependency and no catalog entry.",
              "hash": "816a9def763d"
            }
          },
          {
            "text": "`bottools-core` applies it with the port contract suite, in #69.",
            "ref": "plan.md#no-module-applies-java-test-fixtures",
            "excerpt": {
              "ref": "plan.md#no-module-applies-java-test-fixtures",
              "heading": "No module applies `java-test-fixtures`",
              "paragraph": "`bottools-core` applies it with the contract suite in #69, and `bottools-http` with `FakeApiClient` in #8 (architecture §7.8, §7.11). This unit adds no source under any module's `src/testFixtures`, no `testFixtures…` dependency and no catalog entry.",
              "hash": "816a9def763d"
            }
          },
          {
            "text": "`bottools-http` applies it with `FakeApiClient`, in #8.",
            "ref": "plan.md#no-module-applies-java-test-fixtures",
            "excerpt": {
              "ref": "plan.md#no-module-applies-java-test-fixtures",
              "heading": "No module applies `java-test-fixtures`",
              "paragraph": "`bottools-core` applies it with the contract suite in #69, and `bottools-http` with `FakeApiClient` in #8 (architecture §7.8, §7.11). This unit adds no source under any module's `src/testFixtures`, no `testFixtures…` dependency and no catalog entry.",
              "hash": "816a9def763d"
            }
          }
        ],
        "defense": "This change is build configuration alone. Each module applies the plugin with the first code that needs it, and relies on the skip, the check and the exemptions with no change to the build.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4, §11",
        "link": "plan.md#no-module-applies-java-test-fixtures"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No module applies `java-test-fixtures`: the plugin is named only in `bottools.published-library`'s skip, and no module holds a `src/testFixtures` source set.",
            "state": "as-planned",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Everything below is at version `1.0.0-SNAPSHOT`. Nothing is published, tagged or released, and no module applies `java-test-fixtures` (plan §4).",
              "hash": "682a0b248be1"
            }
          },
          {
            "text": "`bottools-core` does not apply it; it stays with #69, with the port contract suite.",
            "state": "as-planned"
          },
          {
            "text": "`bottools-http` does not apply it; it stays with #8, with `FakeApiClient`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "published-fixtures",
      "group": "Left for later",
      "name": "Published test fixtures",
      "system": "build-and-ci-skeleton",
      "where": "the publication",
      "gap": {
        "kind": "missing",
        "summary": "Plugin and provider authors get no test fixtures to build against. The phase publishes none, and the skip and the check this unit adds keep it so.",
        "evidence": [
          "`../architecture.md:157` — no published test fixtures; publishing them is unit 18 of the parent design"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "later-phase",
          "name": "Left to the parent design's phase for published test fixtures",
          "verdict": "accepted",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "No test fixtures are published.",
            "ref": "plan.md#no-published-test-fixtures",
            "excerpt": {
              "ref": "plan.md#no-published-test-fixtures",
              "heading": "No published test fixtures",
              "paragraph": "Publishing them is Phase 18 (#17) (architecture §4). The skip has no opt-out so that the only way to publish fixtures is the later edit of one convention, with its proofs (§11).",
              "hash": "6e8b08d80115"
            }
          },
          {
            "text": "Publishing them is a later edit of the one convention and its proofs, in Phase 18 (#17).",
            "ref": "plan.md#11-interfaces-with-sibling-units",
            "excerpt": {
              "ref": "plan.md#11-interfaces-with-sibling-units",
              "heading": "11. Interfaces with sibling units",
              "paragraph": "#64 `failure-foundations` (landed, PR #73). This unit is the later of the two that change `config/detekt/detekt.yml`, so it rebases nothing and keeps the gating equality itself. It pins itself to the code as built: · The detekt file's guards. `ForbiddenMethodCall` has `active: true`, two `methods` (`kotlin.mapCatching`, `kotlin.recoverCatching`, each with a non-blank `reason`) and no `includes` or `excludes`; `ForbiddenImport` has `active: true`, `includes: ['/bottools-core/']`, three `forbiddenImports` (`java.time.Instant`, `Clock`, `Duration`) and no `excludes`. Both stay byte-for-byte, …",
              "hash": "da6fc73ad471"
            }
          }
        ],
        "defense": "The phase publishes no test fixtures. The skip has no opt-out, so publishing them is a later edit of the one convention and of the check, with the proofs that assert the opposite changed alongside.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4, §11",
        "link": "plan.md#no-published-test-fixtures"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No test fixtures are published: nothing is published, tagged or released, and every publication still holds the five files it held before.",
            "state": "as-planned",
            "ref": "consequences.md#1-published-artifacts",
            "excerpt": {
              "ref": "consequences.md#1-published-artifacts",
              "heading": "1. Published artifacts",
              "paragraph": "None. Nothing is published and no version moves: the modules stay at `1.0.0-SNAPSHOT`, and no ABI dump changes.",
              "hash": "6d4bd0422fd0"
            }
          },
          {
            "text": "Publishing them stays a later edit of the one convention and of the check, with the proofs that assert the opposite, in Phase 18 (#17).",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "The units of this phase that this change meets (architecture §13.1):",
              "hash": "db8f8274a2cd"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Build configuration alone: `bottools.published-library` skips the three test-fixtures variants wherever `java-test-fixtures` is applied, `verifyNoPublishedTestFixtures` runs in `check` and before every publication of the six published modules, and the shared detekt configuration leaves `src/testFixtures` alone in nine rules that test code trips and in `InjectDispatcher`. No module applies the plugin yet, so every publication holds the five files it held before; nothing is published and the modules stay at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "nothingPublished": true,
      "note": "no published artifact, ABI dump or version changes: the change is to the build alone"
    },
    "none": null,
    "downstream": [
      {
        "who": "The six published modules",
        "kind": "artifact",
        "system": "build-and-ci-skeleton",
        "effect": "none",
        "summary": "Each registers `verifyNoPublishedTestFixtures`, which runs in its `check` and before every task that publishes it. None applies `java-test-fixtures`, so each still publishes the `.jar`, the sources and javadoc jars, the `.module` file and the POM it published before.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Contributors to this repository",
        "kind": "operator",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "A module that applies `java-test-fixtures` publishes none of its fixtures, and a variant named `testFixtures…` or a capability named `…-test-fixtures` in a generated `.module` file fails `check` and stops every publication. Test fixtures are left alone by nine detekt rules that test code trips and by `InjectDispatcher`, and held to both source guards and `SuspendFunSwallowedCancellation`.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "build-logic's tests",
        "kind": "system",
        "system": "build-and-ci-skeleton",
        "effect": "additive",
        "summary": "`SampleProject` gains a factory for test fixtures and its copy of the detekt configuration follows the file; three component classes, one of them for the factory, one deterministic class and three integration classes are new, and the gating classes, the four detekt classes, the Maven Local publication and the configuration-cache test are extended.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The CI and release workflows",
        "kind": "system",
        "system": "build-and-ci-skeleton",
        "effect": "additive",
        "summary": "`build` and `publishToMavenLocal` run the new check in the six modules, and every task that publishes to Maven Central depends on it; the build-logic job runs four new nested-build workspaces and compiles test fixtures in five existing ones. No workflow changes.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The later units that apply `java-test-fixtures` (#69 in `bottools-core`, #8 in `bottools-http`)",
        "kind": "system",
        "system": "build-and-ci-skeleton",
        "effect": "additive",
        "summary": "They apply the plugin with no change to the build: the skip, the check, the exemptions and `detektTestFixtures` on `check` hold wherever it is applied, and their fixtures are held to both source guards and `SuspendFunSwallowedCancellation`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "The units that apply `java-test-fixtures` (#69, #8)",
        "need": "none",
        "system": "build-and-ci-skeleton",
        "summary": "Nothing to change in the build: they declare their fixtures' own dependencies and write no skip of their own; a rule outside the ten that their fixtures trip is fixed in the fixtures, or suppressed on the declaration with a one-line reason.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Phase 18 (#17), which publishes the test fixtures",
        "need": "required",
        "system": "build-and-ci-skeleton",
        "summary": "It removes or conditions the skip and relaxes the check, each in one place, turns explicit API mode and Dokka on for the fixtures, and changes the proofs of the skip, of the check and of the Maven Local publication, which assert the opposite.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Consumers of the published modules",
        "need": "none",
        "system": null,
        "summary": "Nothing to change: no artifact, ABI dump or version moves, and the artifacts ask nothing new of a consumer.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [
      {
        "what": "Three component classes are new rather than two: `SampleProjectComponentTest` pins where `SampleProject.withTestFixtures` puts the plugin, after the convention plugin by default, and when it fails.",
        "why": "The plan named no test class for the sample projects' new factory; its behaviour is pinned beside the scan's and the check's.",
        "when": "s3",
        "entry": "downstream.2",
        "system": "build-and-ci-skeleton",
        "ref": "final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "d08368e",
        "merge": "d2ad610",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": false,
          "before": {
            "lines": 25,
            "classes": 6,
            "members": 7
          },
          "after": {
            "lines": 25,
            "classes": 6,
            "members": 7
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-data-sqlite/api/bottools-data-sqlite.api",
          "module": "bottools-data-sqlite",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-http/api/bottools-http.api",
          "module": "bottools-http",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-plugins/api/bottools-plugins.api",
          "module": "bottools-plugins",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-stats/api/bottools-stats.api",
          "module": "bottools-stats",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools/api/bottools.api",
          "module": "bottools",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "updated": "2026-12-22T03:00:08Z",
    "added": [
      {
        "class": "TestFixturesScanComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/TestFixturesScanComponentTest.kt",
        "tests": 11,
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "VerifyNoPublishedTestFixturesComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyNoPublishedTestFixturesComponentTest.kt",
        "tests": 15,
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "TestFixturesScanDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/TestFixturesScanDeterministicTest.kt",
        "tests": 13,
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "TestFixturesSkipIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/TestFixturesSkipIntegrationTest.kt",
        "tests": 7,
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "VerifyNoPublishedTestFixturesIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt",
        "tests": 6,
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "DetektTestFixturesExemptionsIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektTestFixturesExemptionsIntegrationTest.kt",
        "tests": 5,
        "stage": "s7",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "SampleProjectComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/SampleProjectComponentTest.kt",
        "tests": 4,
        "rows": [
          "sample-project-proofs"
        ],
        "stage": "Quality Review 3 fixes"
      }
    ],
    "amended": [
      {
        "class": "BuildLogicPluginsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt",
        "tests": 5,
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "PublishToMavenLocalEndToEndTest",
        "module": "build-logic",
        "testSet": "e2e",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt",
        "tests": 5,
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "ConfigurationCacheReuseNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt",
        "tests": 6,
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "RootScriptsAgreementGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
        "tests": 17,
        "stage": "s6",
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "DetektLoosenedRulesIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt",
        "tests": 8,
        "stage": "s7",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "DetektForbiddenMethodCallIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
        "tests": 7,
        "stage": "s7",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "DetektForbiddenImportIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
        "tests": 7,
        "stage": "s7",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "DetektSuspendFunSwallowedCancellationIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt",
        "tests": 12,
        "stage": "s7",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "WorkflowsAgreementGatingTest",
        "module": "build-logic",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "DokkaConventionIntegrationTest",
        "module": "build-logic",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "JavaFloorCheckIntegrationTest",
        "module": "build-logic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "LoggingBackendCheckIntegrationTest",
        "module": "build-logic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "ReleasableMetadataIntegrationTest",
        "module": "build-logic",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "KotlinLibraryConventionIntegrationTest",
        "module": "build-logic",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      },
      {
        "class": "StrictPinConsumerEndToEndTest",
        "module": "build-logic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T02:51:22Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "bottools-core": {
          "gating": 4,
          "component": 9,
          "integration": 1,
          "deterministic": 2,
          "nonfunctional": 1
        },
        "bottools-data-sqlite": {
          "integration": 1
        },
        "bottools-stats": {
          "integration": 1
        }
      }
    }
  },
  "roadmap": {
    "issue": 4,
    "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
    "asOf": "2026-12-13",
    "items": [
      {
        "issue": 64,
        "title": "Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 65,
        "title": "Phase 2 · 2 — Unpublished test fixtures in the build conventions",
        "state": "OPEN"
      },
      {
        "issue": 66,
        "title": "Phase 2 · 3 — Ids and validated names",
        "state": "OPEN"
      },
      {
        "issue": 67,
        "title": "Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs",
        "state": "OPEN"
      },
      {
        "issue": 68,
        "title": "Phase 2 · 5 — Named logging events and their emitter",
        "state": "OPEN"
      },
      {
        "issue": 69,
        "title": "Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite",
        "state": "OPEN"
      },
      {
        "issue": 70,
        "title": "Phase 2 · 7 — Setting<T> and typed access to guild settings",
        "state": "OPEN"
      },
      {
        "issue": 71,
        "title": "Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite",
        "state": "OPEN"
      },
      {
        "issue": 72,
        "title": "Phase 2 · 9 — Configuration reader, Secret and BotConfig",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [
    {
      "issue": 69,
      "note": "`java-test-fixtures` on `bottools-core`, with the contract suite"
    },
    {
      "issue": 8,
      "note": "`java-test-fixtures` on `bottools-http`, with `FakeApiClient`"
    },
    {
      "issue": 6,
      "note": "The first build here to consume another module's test fixtures under the skip: `bottools-data-sqlite`, with the SQLite storage"
    },
    {
      "issue": 17,
      "note": "Publishing the test fixtures, in Phase 18: the skip removed or conditioned and the check relaxed, each in one place, and the proofs that assert the opposite changed with them; at the latest, the failure message's last sentence reworded"
    },
    {
      "name": "An exemption for any of the six inactive rules that carry detekt's test paths",
      "note": "The change that activates it"
    },
    {
      "name": "A detekt bump",
      "note": "Also re-runs the exemptions class and checks the rule-set keys of the nine rules, since 2.0.0-alpha.7 moves rules between rule sets"
    },
    {
      "name": "A Gradle or vanniktech maven-publish bump",
      "note": "Re-runs the proofs of the skip and the check"
    },
    {
      "name": "A proof of the skip with the sources variant missing",
      "note": "The change that moves the convention off `SourcesJar.Sources()`"
    },
    {
      "name": "The failure message's last sentence",
      "note": "Says that the convention skips the variants `java-test-fixtures` and vanniktech add: the next change to the check, or #17 at the latest"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "A plan stage's opening of 2026-12-22 00:30:11 UTC is reworded in the detail it wrote, the report that closed consequences and #4's mirror of it: The consequences now hold five known gaps: a fifth, that no test proves the skip's path for a missing sources variant, was added to them after the stage closed. The passage now reads \"five known gaps\".",
        "when": "2026-12-22",
        "reword": {
          "event": "plan-stage",
          "at": "2026-12-22T00:30:11Z",
          "from": "sha256:106c48a475c5",
          "to": "sha256:5376e5e1eb58"
        }
      },
      {
        "what": "A plan stage's opening of 2026-12-22 00:30:11 UTC is reworded in the detail it wrote, the report that closed consequences and #4's mirror of it: The consequences now hold six known gaps: a sixth, that no nested build shows the nine detekt rules still leaving src/test alone under their restated lists, was added to them after the stage closed. The passage now reads \"six known gaps\".",
        "when": "2026-12-22",
        "reword": {
          "event": "plan-stage",
          "at": "2026-12-22T00:30:11Z",
          "from": "sha256:5376e5e1eb58",
          "to": "sha256:69ac196179bd"
        }
      },
      {
        "what": "A plan stage's opening of 2026-12-22 00:30:11 UTC is reworded in the detail it wrote, the report that closed consequences and #4's mirror of it: The consequences now hold seven known gaps: a seventh, that the last sentence of the check's failure message credits java-test-fixtures with all three variants, was added to them after the stage closed. The passage now reads \"seven known gaps\".",
        "when": "2026-12-22",
        "reword": {
          "event": "plan-stage",
          "at": "2026-12-22T00:30:11Z",
          "from": "sha256:69ac196179bd",
          "to": "sha256:36efd77bb505"
        }
      },
      {
        "what": "Seven As built statements of the rows module-metadata-check and sample-project-proofs cited final-implementation.md's Deviations section by its old anchor, #deviations, which the document's rewrite into numbered sections removed. Each now cites the numbered deviation it rests on (§4.1 to §4.4), and its excerpt is re-copied from that section; the statements' text and states are unchanged. Checked against the rewritten document's headings and by check.js.",
        "when": "2026-12-22"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "64": "../64-failure-foundations/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html"
  }
}
);
