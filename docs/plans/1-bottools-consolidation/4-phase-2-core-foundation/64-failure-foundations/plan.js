/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 64,
  "slug": "64-failure-foundations",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations",
  "kind": "issue",
  "title": "Failure foundations",
  "issueTitle": "Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker",
  "function": "Nothing in `bottools-core` gives an expected failure a base or wraps a suspend call in a `Result` without swallowing the caller's cancellation, and no marker gates implementing an interface. This run adds the foundation the core's later units compile against: the stackless `BotToolsException` base and `ValueFormatException`; the `inline` helpers `foldFailure`, `flatMap` and `recoverFailure`; the non-inline `suspendCatching`, which lets a cancellation propagate only when the calling coroutine is no longer active; and the `ExperimentalForInheritanceBotToolsApi` marker, each public at Stable Core, with the guards that keep them true across modules, in detekt and in the sources. Unit 1 of #4, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-07T00:33:53Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-64-failure-foundations",
  "baseline": {
    "ref": "main",
    "sha": "84ed6ea",
    "date": "2026-12-06"
  },
  "asBuilt": {
    "sha": "d08368e1ea900371c2d33e8df98bc4c5a1ee988e",
    "merge": "d08368e1ea900371c2d33e8df98bc4c5a1ee988e",
    "pr": 73,
    "date": "2026-12-13",
    "at": "2026-12-13T09:31:45Z",
    "commits": [
      {
        "sha": "4cbed39",
        "at": "2026-12-07T00:57:27Z",
        "step": "research"
      },
      {
        "sha": "4aeaddc",
        "at": "2026-12-07T01:07:51Z",
        "step": "research"
      },
      {
        "sha": "1350293",
        "at": "2026-12-07T01:13:56Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "84ed6ea",
        "merge": "d08368e",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 58,
        "add": 41663,
        "del": 4312,
        "byKind": {
          "code": {
            "files": 5,
            "add": 256,
            "del": 3
          },
          "tests": {
            "files": 21,
            "add": 2297,
            "del": 21
          },
          "dump": {
            "files": 1,
            "add": 19,
            "del": 0
          },
          "build": {
            "files": 3,
            "add": 3,
            "del": 0
          },
          "documents": {
            "files": 12,
            "add": 3927,
            "del": 3
          },
          "boards": {
            "files": 16,
            "add": 35161,
            "del": 4285
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 25,
          "add": 39064,
          "del": 4285,
          "kinds": {
            "documents": 3903,
            "boards": 39446
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 21,
              "add": 35677,
              "del": 918,
              "kinds": {
                "documents": 3903,
                "boards": 32692
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 18,
                  "add": 33010,
                  "del": 552,
                  "kinds": {
                    "documents": 3903,
                    "boards": 29659
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 14,
                      "add": 31986,
                      "del": 393,
                      "kinds": {
                        "documents": 3896,
                        "boards": 28483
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
              "add": 3387,
              "del": 3367,
              "kinds": {
                "boards": 6754
              },
              "system": null
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 20,
          "add": 1376,
          "del": 0,
          "kinds": {
            "code": 217,
            "tests": 1139,
            "dump": 19,
            "build": 1
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 18,
              "add": 1356,
              "del": 0,
              "kinds": {
                "code": 217,
                "tests": 1139
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 14,
                  "add": 1139,
                  "del": 0,
                  "kinds": {
                    "tests": 1139
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 14,
                      "add": 1139,
                      "del": 0,
                      "kinds": {
                        "tests": 1139
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 4,
                  "add": 217,
                  "del": 0,
                  "kinds": {
                    "code": 217
                  },
                  "system": null,
                  "systems": 1,
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 4,
                      "add": 217,
                      "del": 0,
                      "kinds": {
                        "code": 217
                      },
                      "system": null,
                      "systems": 1
                    }
                  ]
                }
              ]
            },
            {
              "path": "bottools-core/api/",
              "files": 1,
              "add": 19,
              "del": 0,
              "kinds": {
                "dump": 19
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 6,
          "add": 805,
          "del": 21,
          "kinds": {
            "tests": 826
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 6,
              "add": 805,
              "del": 21,
              "kinds": {
                "tests": 826
              },
              "system": "build-and-ci-skeleton",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 6,
                  "add": 805,
                  "del": 21,
                  "kinds": {
                    "tests": 826
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 6,
                      "add": 805,
                      "del": 21,
                      "kinds": {
                        "tests": 826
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
          "path": "bottools-data-sqlite/",
          "files": 2,
          "add": 354,
          "del": 0,
          "kinds": {
            "tests": 353,
            "build": 1
          },
          "system": null,
          "children": [
            {
              "path": "bottools-data-sqlite/src/",
              "files": 1,
              "add": 353,
              "del": 0,
              "kinds": {
                "tests": 353
              },
              "system": null,
              "children": [
                {
                  "path": "bottools-data-sqlite/src/test/",
                  "files": 1,
                  "add": 353,
                  "del": 0,
                  "kinds": {
                    "tests": 353
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-data-sqlite/src/test/kotlin/",
                      "files": 1,
                      "add": 353,
                      "del": 0,
                      "kinds": {
                        "tests": 353
                      },
                      "system": null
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
          "del": 3,
          "kinds": {
            "code": 42
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "config/detekt/",
              "files": 1,
              "add": 39,
              "del": 3,
              "kinds": {
                "code": 42
              },
              "system": "build-and-ci-skeleton"
            }
          ]
        },
        {
          "path": "gradle/",
          "files": 1,
          "add": 1,
          "del": 0,
          "kinds": {
            "build": 1
          },
          "system": "build-and-ci-skeleton"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dashboard.html",
          "add": 10239,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 3362,
          "del": 3344,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/plan.js",
          "add": 4624,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/plan.json",
          "add": 4621,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 3166,
          "del": 203,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 2720,
          "del": 95,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 2720,
          "del": 95,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/plan.md",
          "add": 1531,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 889,
          "del": 122,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 889,
          "del": 122,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 889,
          "del": 122,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/superseded/plan-2026-12-13.md",
          "add": 922,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 419,
          "del": 109,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/final-implementation.md",
          "add": 522,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/research/detekt-forbidden-rules.md",
          "add": 491,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt",
          "add": 353,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 299,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 299,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/consequences.md",
          "add": 242,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
          "add": 214,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt",
          "add": 202,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
          "add": 199,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
          "add": 180,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/research/README.md",
          "add": 175,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt",
          "add": 141,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "failure-and-result"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
          "add": 135,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
          "add": 107,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt",
          "add": 105,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
          "add": 104,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt",
          "add": 89,
          "del": 13,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
          "add": 90,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
          "add": 80,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
          "add": 73,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt",
          "add": 63,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt",
          "add": 45,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "config/detekt/detekt.yml",
          "add": 39,
          "del": 3,
          "bin": false,
          "kind": "code",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
          "add": 40,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt",
          "add": 37,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
          "add": 36,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 16,
          "del": 15,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
          "add": 29,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt",
          "add": 27,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt",
          "add": 26,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "failure-and-result"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt",
          "add": 23,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "failure-and-result"
        },
        {
          "path": "bottools-core/api/bottools-core.api",
          "add": 19,
          "del": 0,
          "bin": false,
          "kind": "dump",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 13,
          "del": 2,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 5,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/architecture.md",
          "add": 9,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 8,
        "add": 29,
        "del": 5
      }
    }
  },
  "systems": [
    {
      "slug": "failure-and-result",
      "name": "Failure model and Result helpers",
      "slot": 8,
      "top": "Failure model and Result helpers",
      "status": "built",
      "board": null
    },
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
    "since": "2026-12-13T09:38:44Z",
    "updated": "2026-12-13T09:38:44Z",
    "detail": "Landed in PR #73.",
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
    "interview": [],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-13T05:06:38Z"
    },
    "stages": [
      {
        "id": "s1",
        "name": "Failure base and parse failure",
        "state": "done",
        "rows": [
          "failure-base",
          "abi-dump-and-version"
        ],
        "brief": "Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "BotToolsException and its test"
          },
          {
            "id": "b",
            "name": "ValueFormatException and its test"
          },
          {
            "id": "c",
            "name": "The ABI dump"
          }
        ],
        "started": "2026-12-07T01:49:59Z",
        "report": "The failure base and the parse failure are built with their component tests and their entries in the ABI dump, and the core module's checks pass. Two points differ from the plan: the blank-check message reads \"The expected value must not be blank\", and the base class suppresses the detekt rule that reports an abstract class with no abstract member.",
        "late": true
      },
      {
        "id": "s2",
        "name": "Result helpers and suspendCatching",
        "state": "done",
        "rows": [
          "result-helpers",
          "suspend-catching",
          "coroutines-test-entry",
          "abi-dump-and-version"
        ],
        "brief": "Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump.",
        "steps": [
          {
            "id": "a",
            "name": "Catalog entry and core test dependency"
          },
          {
            "id": "b",
            "name": "Results.kt"
          },
          {
            "id": "c",
            "name": "Tests of the three helpers"
          },
          {
            "id": "d",
            "name": "Tests of suspendCatching"
          },
          {
            "id": "e",
            "name": "The ABI dump"
          }
        ],
        "started": "2026-12-08T01:28:43Z",
        "finished": "2026-12-08T05:19:56Z",
        "report": "Stage s2 is built: the three Result helpers and suspendCatching, their component tests, the coroutines test library on the core module's test classpath, and the regenerated ABI dump. The core module's check passes. Comment lines are now exempt from the line-length limit, so the KDoc contract table can keep its long rows."
      },
      {
        "id": "s3",
        "name": "Inheritance marker",
        "state": "done",
        "rows": [
          "inheritance-marker",
          "abi-dump-and-version"
        ],
        "brief": "Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump.",
        "steps": [
          {
            "id": "a",
            "name": "ExperimentalForInheritanceBotToolsApi"
          },
          {
            "id": "b",
            "name": "Its component test"
          },
          {
            "id": "c",
            "name": "The ABI dump"
          }
        ],
        "started": "2026-12-08T05:19:56Z",
        "finished": "2026-12-10T23:05:12Z",
        "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
      },
      {
        "id": "s4",
        "name": "Core checks",
        "state": "done",
        "rows": [
          "failure-base",
          "result-helpers",
          "suspend-catching",
          "inheritance-marker",
          "coroutines-test-entry",
          "abi-dump-and-version"
        ],
        "brief": "The core module builds and passes every check with the new code.",
        "steps": [
          {
            "id": "a",
            "name": "Run the core module's checks"
          }
        ],
        "finished": "2026-12-10T23:05:12Z",
        "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
      },
      {
        "id": "s5",
        "name": "Cross-module guard",
        "state": "done",
        "rows": [
          "cross-module-guard",
          "coroutines-test-entry"
        ],
        "brief": "Calls the helpers and suspendCatching from a second module on real suspension.",
        "steps": [
          {
            "id": "a",
            "name": "Test dependency of bottools-data-sqlite"
          },
          {
            "id": "b",
            "name": "The linkage test"
          }
        ],
        "finished": "2026-12-10T23:05:12Z",
        "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
      },
      {
        "id": "s6",
        "name": "Source guards",
        "state": "done",
        "rows": [
          "source-guards"
        ],
        "brief": "Switches on the call ban and the java.time import guard in the shared detekt configuration.",
        "steps": [
          {
            "id": "a",
            "name": "The two rules in detekt.yml"
          },
          {
            "id": "b",
            "name": "The sample projects' copy of the configuration"
          },
          {
            "id": "c",
            "name": "The gating tests"
          }
        ],
        "started": "2026-12-10T23:05:12Z",
        "finished": "2026-12-10T23:22:07Z",
        "report": "Stage s6 is built: the detekt configuration holds the two source guards, the ban on mapCatching and recoverCatching and the ban on importing java.time.Instant, Clock and Duration in bottools-core; the sample projects write the repository's configuration in full; and the gating tests check both guards, the folder the import guard names, and that the copy equals the file. The gating tests pass and both library modules pass their checks. The nested-build proofs are next."
      },
      {
        "id": "s7",
        "name": "Nested-build proofs",
        "state": "done",
        "rows": [
          "detekt-fixture",
          "source-guards"
        ],
        "brief": "Proves the two guards and the shipped shape of suspendCatching on sample projects.",
        "steps": [
          {
            "id": "a",
            "name": "Shipped-shape fixtures"
          },
          {
            "id": "b",
            "name": "The call-ban proof"
          },
          {
            "id": "c",
            "name": "The import-guard proof"
          }
        ],
        "started": "2026-12-10T23:22:07Z",
        "finished": "2026-12-13T04:14:06Z",
        "report": "Stage s7 is built: the nested-build proofs. The swallowed-cancellation integration tests now build with the repository's configuration and show that the body suspendCatching ships with is accepted while the same body with braces around its ensureActive call is reported. Two new integration test classes show that the call ban reports mapCatching and recoverCatching in main and test sources and leaves map and recover alone, and that the import guard reports the three banned java.time imports in a module named bottools-core and leaves a sibling module alone. All three classes pass. The documents are next."
      },
      {
        "id": "s8",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date.",
        "steps": [
          {
            "id": "a",
            "name": "README",
            "state": "done",
            "finished": "2026-12-13T04:25:06Z"
          },
          {
            "id": "b",
            "name": "CHANGELOG",
            "state": "done",
            "finished": "2026-12-13T04:25:24Z"
          },
          {
            "id": "c",
            "name": "CONTRIBUTING",
            "state": "done",
            "finished": "2026-12-13T04:25:57Z"
          }
        ],
        "started": "2026-12-13T04:14:06Z",
        "finished": "2026-12-13T04:26:11Z",
        "report": "The README now says bottools-core holds the three stability markers and the failure model. The CHANGELOG has one entry under Unreleased, Added, for the failure base, the parse failure, the Result helpers, suspendCatching, the inheritance marker, the coroutines test library, the cross-module test and the two detekt guards. CONTRIBUTING names the three markers, updates the bottools-core row of the module table, and gains the rule on suspendCatching, the rule on the kotlin.time types and an item on what the detekt configuration holds. One deviation: the CHANGELOG entry and CONTRIBUTING also name the two default rules the detekt configuration loosens (InjectDispatcher for test sources, MaxLineLength for comment lines), which the plan's text for these documents does not list."
      },
      {
        "id": "s9",
        "name": "Verification",
        "state": "done",
        "rows": [
          "failure-base",
          "result-helpers",
          "suspend-catching",
          "inheritance-marker",
          "coroutines-test-entry",
          "cross-module-guard",
          "detekt-fixture",
          "source-guards",
          "abi-dump-and-version"
        ],
        "brief": "Runs every check and test the change exercises.",
        "steps": [
          {
            "id": "a",
            "name": "Run the commands of section 8.3",
            "state": "done",
            "finished": "2026-12-13T04:33:16Z"
          }
        ],
        "started": "2026-12-13T04:26:11Z",
        "finished": "2026-12-13T04:33:21Z",
        "report": "Every command of the plan's section 8.3 passed. The check of bottools-core and the check of bottools-data-sqlite pass, the API dump check, detekt, Dokka and the component and integration tests of the two modules included. The detekt, detektMain and detektTest tasks of every library module pass with the two new rules. The umbrella's sources and javadoc jar checks and the aggregated API reference check pass. In build-logic, the gating tests pass, the seven nested-build integration classes that run a detekt task pass, and the configuration-cache reuse test passes. The contract table of suspendCatching renders in the generated API reference as one table with its six rows. Two points differ from the plan and are recorded as deviations: the generated API dump holds flatMap, foldFailure and suspendCatching under their own names and no line for recoverFailure, where the plan expects four mangled names; and Results.kt holds no note that the ensureActive line must not be reformatted, which the plan's risks section mentions and its file-by-file section does not."
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot"
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-13T09:38:44Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-07T00:33:53Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-07T00:33:53Z",
          "ended": "2026-12-07T00:55:19Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "sized",
            "at": "2026-12-07T00:33:53Z"
          },
          "detail": "Unit 1 of the core foundation: the failure base, the Result helpers, suspendCatching, the inheritance marker and their guards; the unit's slice of the design is re-checked against the code before it is built.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-07T00:33:53Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-07T00:33:53Z"
              },
              {
                "id": "write",
                "state": "todo"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              }
            ]
          }
        },
        {
          "since": "2026-12-07T01:13:11Z",
          "ended": "2026-12-07T01:48:35Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-07T01:47:32Z"
          },
          "detail": "consequences.md records the new public API of bottools-core and its ABI dump, the reach of the shared detekt configuration over every library module and every sample build, the contracts with the sibling units, eight known gaps and six follow-ups.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-07T00:33:53Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-07T00:33:53Z",
                "finished": "2026-12-07T01:16:12Z",
                "report": "The unit's slice still fits the code at 84ed6ea: every place it cites holds, no sibling unit has landed, and detekt 2.0.0-alpha.6 carries both source guards."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-07T01:16:12Z",
                "finished": "2026-12-07T01:31:05Z",
                "report": "The draft holds the failure base, the parse failure, the Result helpers, suspendCatching and the inheritance marker with their component tests, the cross-module guard, the two detekt guards with their gating and nested-build proofs, and the document updates, in ten stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-07T01:31:05Z",
                "finished": "2026-12-07T01:42:50Z",
                "report": "The check found that the stages adding public API left the ABI dump to a later stage, that the rule-off detekt configuration would also switch the two new guards off, and that the seam with the test-fixtures unit's detekt edits was not pinned; each was fixed in the plan, which is accepted.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-07T01:42:50Z",
                "finished": "2026-12-07T01:47:32Z",
                "report": "consequences.md records the new public API of bottools-core and its ABI dump, the reach of the shared detekt configuration over every library module and every sample build, the contracts with the sibling units, eight known gaps and six follow-ups."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-07T01:47:32Z",
                "finished": "2026-12-07T01:48:35Z",
                "report": "The plan is accepted with nothing left open: nine stages build the failure base, the Result helpers, suspendCatching, the inheritance marker and their guards, and the consequences record what the later units must honour."
              }
            ]
          }
        }
      ],
      "research": [
        {
          "since": "2026-12-07T00:55:19Z",
          "ended": "2026-12-07T01:13:11Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-07T01:07:31Z"
          },
          "detail": "Research: verifying 1 finding.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-07T00:55:19Z",
              "research": "2026-12-07T00:56:50Z",
              "verification": "2026-12-07T01:07:31Z",
              "complete": "2026-12-07T01:13:11Z"
            }
          },
          "questions": [
            {
              "question": "detekt-forbidden-rules",
              "rows": [
                "source-guards"
              ],
              "findings": "research/detekt-forbidden-rules.md",
              "state": "complete",
              "started": "2026-12-07T00:56:50Z",
              "returned": "2026-12-07T01:06:48Z"
            }
          ]
        }
      ],
      "branch": [
        {
          "since": "2026-12-07T01:48:35Z",
          "ended": "2026-12-07T01:49:59Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-07T01:48:35Z"
          },
          "detail": "The plan is accepted with nothing left open: nine stages build the failure base, the Result helpers, suspendCatching, the inheritance marker and their guards, and the consequences record what the later units must honour.",
          "branch": "feat/issue-64-failure-foundations"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-07T01:49:59Z",
          "ended": "2026-12-07T01:50:18Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "branch-cut",
            "at": "2026-12-07T01:49:59Z"
          },
          "detail": "Branch `feat/issue-64-failure-foundations` cut; implementation starts at s1: Failure base and parse failure.",
          "stages": [
            {
              "id": "s1",
              "name": "Failure base and parse failure",
              "state": "current",
              "rows": [
                "failure-base",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "BotToolsException and its test"
                },
                {
                  "id": "b",
                  "name": "ValueFormatException and its test"
                },
                {
                  "id": "c",
                  "name": "The ABI dump"
                }
              ],
              "brief": "Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump.",
              "started": "2026-12-07T01:49:59Z"
            },
            {
              "id": "s2",
              "name": "Result helpers and suspendCatching",
              "state": "todo",
              "rows": [
                "result-helpers",
                "suspend-catching",
                "coroutines-test-entry",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "Catalog entry and core test dependency"
                },
                {
                  "id": "b",
                  "name": "Results.kt"
                },
                {
                  "id": "c",
                  "name": "Tests of the three helpers"
                },
                {
                  "id": "d",
                  "name": "Tests of suspendCatching"
                },
                {
                  "id": "e",
                  "name": "The ABI dump"
                }
              ],
              "brief": "Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump."
            },
            {
              "id": "s3",
              "name": "Inheritance marker",
              "state": "todo",
              "rows": [
                "inheritance-marker",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "ExperimentalForInheritanceBotToolsApi"
                },
                {
                  "id": "b",
                  "name": "Its component test"
                },
                {
                  "id": "c",
                  "name": "The ABI dump"
                }
              ],
              "brief": "Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump."
            },
            {
              "id": "s4",
              "name": "Core checks",
              "state": "todo",
              "rows": [
                "failure-base",
                "result-helpers",
                "suspend-catching",
                "inheritance-marker",
                "coroutines-test-entry",
                "abi-dump-and-version"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the core module's checks"
                }
              ],
              "brief": "The core module builds and passes every check with the new code."
            },
            {
              "id": "s5",
              "name": "Cross-module guard",
              "state": "todo",
              "rows": [
                "cross-module-guard",
                "coroutines-test-entry"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "Test dependency of bottools-data-sqlite"
                },
                {
                  "id": "b",
                  "name": "The linkage test"
                }
              ],
              "brief": "Calls the helpers and suspendCatching from a second module on real suspension."
            },
            {
              "id": "s6",
              "name": "Source guards",
              "state": "todo",
              "rows": [
                "source-guards"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The two rules in detekt.yml"
                },
                {
                  "id": "b",
                  "name": "The sample projects' copy of the configuration"
                },
                {
                  "id": "c",
                  "name": "The gating tests"
                }
              ],
              "brief": "Switches on the call ban and the java.time import guard in the shared detekt configuration."
            },
            {
              "id": "s7",
              "name": "Nested-build proofs",
              "state": "todo",
              "rows": [
                "detekt-fixture",
                "source-guards"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "Shipped-shape fixtures"
                },
                {
                  "id": "b",
                  "name": "The call-ban proof"
                },
                {
                  "id": "c",
                  "name": "The import-guard proof"
                }
              ],
              "brief": "Proves the two guards and the shipped shape of suspendCatching on sample projects."
            },
            {
              "id": "s8",
              "name": "Documents",
              "state": "todo",
              "rows": [
                "readme-changelog"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "README"
                },
                {
                  "id": "b",
                  "name": "CHANGELOG"
                },
                {
                  "id": "c",
                  "name": "CONTRIBUTING"
                }
              ],
              "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date."
            },
            {
              "id": "s9",
              "name": "Verification",
              "state": "todo",
              "rows": [
                "failure-base",
                "result-helpers",
                "suspend-catching",
                "inheritance-marker",
                "coroutines-test-entry",
                "cross-module-guard",
                "detekt-fixture",
                "source-guards",
                "abi-dump-and-version"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the commands of section 8.3"
                }
              ],
              "brief": "Runs every check and test the change exercises."
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-07T04:45:50Z",
          "ended": "2026-12-07T05:12:26Z",
          "endedBy": "run-restarted",
          "to": "implementation",
          "event": {
            "name": "resumed",
            "at": "2026-12-07T04:45:50Z"
          },
          "detail": "The user has built stage s1, the failure base and parse failure, and asked for it to be checked against the plan before the rest is built.",
          "stages": [
            {
              "id": "s1",
              "name": "Failure base and parse failure",
              "state": "current",
              "rows": [
                "failure-base",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "BotToolsException and its test"
                },
                {
                  "id": "b",
                  "name": "ValueFormatException and its test"
                },
                {
                  "id": "c",
                  "name": "The ABI dump"
                }
              ],
              "brief": "Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump.",
              "started": "2026-12-07T01:49:59Z"
            },
            {
              "id": "s2",
              "name": "Result helpers and suspendCatching",
              "state": "todo",
              "rows": [
                "result-helpers",
                "suspend-catching",
                "coroutines-test-entry",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "Catalog entry and core test dependency"
                },
                {
                  "id": "b",
                  "name": "Results.kt"
                },
                {
                  "id": "c",
                  "name": "Tests of the three helpers"
                },
                {
                  "id": "d",
                  "name": "Tests of suspendCatching"
                },
                {
                  "id": "e",
                  "name": "The ABI dump"
                }
              ],
              "brief": "Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump."
            },
            {
              "id": "s3",
              "name": "Inheritance marker",
              "state": "todo",
              "rows": [
                "inheritance-marker",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "ExperimentalForInheritanceBotToolsApi"
                },
                {
                  "id": "b",
                  "name": "Its component test"
                },
                {
                  "id": "c",
                  "name": "The ABI dump"
                }
              ],
              "brief": "Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump."
            },
            {
              "id": "s4",
              "name": "Core checks",
              "state": "todo",
              "rows": [
                "failure-base",
                "result-helpers",
                "suspend-catching",
                "inheritance-marker",
                "coroutines-test-entry",
                "abi-dump-and-version"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the core module's checks"
                }
              ],
              "brief": "The core module builds and passes every check with the new code."
            },
            {
              "id": "s5",
              "name": "Cross-module guard",
              "state": "todo",
              "rows": [
                "cross-module-guard",
                "coroutines-test-entry"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "Test dependency of bottools-data-sqlite"
                },
                {
                  "id": "b",
                  "name": "The linkage test"
                }
              ],
              "brief": "Calls the helpers and suspendCatching from a second module on real suspension."
            },
            {
              "id": "s6",
              "name": "Source guards",
              "state": "todo",
              "rows": [
                "source-guards"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The two rules in detekt.yml"
                },
                {
                  "id": "b",
                  "name": "The sample projects' copy of the configuration"
                },
                {
                  "id": "c",
                  "name": "The gating tests"
                }
              ],
              "brief": "Switches on the call ban and the java.time import guard in the shared detekt configuration."
            },
            {
              "id": "s7",
              "name": "Nested-build proofs",
              "state": "todo",
              "rows": [
                "detekt-fixture",
                "source-guards"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "Shipped-shape fixtures"
                },
                {
                  "id": "b",
                  "name": "The call-ban proof"
                },
                {
                  "id": "c",
                  "name": "The import-guard proof"
                }
              ],
              "brief": "Proves the two guards and the shipped shape of suspendCatching on sample projects."
            },
            {
              "id": "s8",
              "name": "Documents",
              "state": "todo",
              "rows": [
                "readme-changelog"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "README"
                },
                {
                  "id": "b",
                  "name": "CHANGELOG"
                },
                {
                  "id": "c",
                  "name": "CONTRIBUTING"
                }
              ],
              "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date."
            },
            {
              "id": "s9",
              "name": "Verification",
              "state": "todo",
              "rows": [
                "failure-base",
                "result-helpers",
                "suspend-catching",
                "inheritance-marker",
                "coroutines-test-entry",
                "cross-module-guard",
                "detekt-fixture",
                "source-guards",
                "abi-dump-and-version"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the commands of section 8.3"
                }
              ],
              "brief": "Runs every check and test the change exercises."
            }
          ],
          "outage": "The computer was shut down; the run is taken up again from its handoff."
        },
        {
          "since": "2026-12-07T18:13:01Z",
          "ended": "2026-12-13T04:44:38Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-13T04:33:21Z",
            "note": "s9 reported done; Quality Review next"
          },
          "detail": "Every command of the plan's section 8.3 passed. The check of bottools-core and the check of bottools-data-sqlite pass, the API dump check, detekt, Dokka and the component and integration tests of the two modules included. The detekt, detektMain and detektTest tasks of every library module pass with the two new rules. The umbrella's sources and javadoc jar checks and the aggregated API reference check pass. In build-logic, the gating tests pass, the seven nested-build integration classes that run a detekt task pass, and the configuration-cache reuse test passes. The contract table of suspendCatching renders in the generated API reference as one table with its six rows. Two points differ from the plan and are recorded as deviations: the generated API dump holds flatMap, foldFailure and suspendCatching under their own names and no line for recoverFailure, where the plan expects four mangled names; and Results.kt holds no note that the ensureActive line must not be reformatted, which the plan's risks section mentions and its file-by-file section does not.",
          "stages": [
            {
              "id": "s1",
              "name": "Failure base and parse failure",
              "state": "done",
              "rows": [
                "failure-base",
                "abi-dump-and-version"
              ],
              "brief": "Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "BotToolsException and its test"
                },
                {
                  "id": "b",
                  "name": "ValueFormatException and its test"
                },
                {
                  "id": "c",
                  "name": "The ABI dump"
                }
              ],
              "started": "2026-12-07T01:49:59Z",
              "report": "The failure base and the parse failure are built with their component tests and their entries in the ABI dump, and the core module's checks pass. Two points differ from the plan: the blank-check message reads \"The expected value must not be blank\", and the base class suppresses the detekt rule that reports an abstract class with no abstract member.",
              "late": true
            },
            {
              "id": "s2",
              "name": "Result helpers and suspendCatching",
              "state": "done",
              "rows": [
                "result-helpers",
                "suspend-catching",
                "coroutines-test-entry",
                "abi-dump-and-version"
              ],
              "brief": "Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump.",
              "steps": [
                {
                  "id": "a",
                  "name": "Catalog entry and core test dependency"
                },
                {
                  "id": "b",
                  "name": "Results.kt"
                },
                {
                  "id": "c",
                  "name": "Tests of the three helpers"
                },
                {
                  "id": "d",
                  "name": "Tests of suspendCatching"
                },
                {
                  "id": "e",
                  "name": "The ABI dump"
                }
              ],
              "started": "2026-12-08T01:28:43Z",
              "finished": "2026-12-08T05:19:56Z",
              "report": "Stage s2 is built: the three Result helpers and suspendCatching, their component tests, the coroutines test library on the core module's test classpath, and the regenerated ABI dump. The core module's check passes. Comment lines are now exempt from the line-length limit, so the KDoc contract table can keep its long rows."
            },
            {
              "id": "s3",
              "name": "Inheritance marker",
              "state": "done",
              "rows": [
                "inheritance-marker",
                "abi-dump-and-version"
              ],
              "brief": "Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump.",
              "steps": [
                {
                  "id": "a",
                  "name": "ExperimentalForInheritanceBotToolsApi"
                },
                {
                  "id": "b",
                  "name": "Its component test"
                },
                {
                  "id": "c",
                  "name": "The ABI dump"
                }
              ],
              "started": "2026-12-08T05:19:56Z",
              "finished": "2026-12-10T23:05:12Z",
              "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
            },
            {
              "id": "s4",
              "name": "Core checks",
              "state": "done",
              "rows": [
                "failure-base",
                "result-helpers",
                "suspend-catching",
                "inheritance-marker",
                "coroutines-test-entry",
                "abi-dump-and-version"
              ],
              "brief": "The core module builds and passes every check with the new code.",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the core module's checks"
                }
              ],
              "finished": "2026-12-10T23:05:12Z",
              "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
            },
            {
              "id": "s5",
              "name": "Cross-module guard",
              "state": "done",
              "rows": [
                "cross-module-guard",
                "coroutines-test-entry"
              ],
              "brief": "Calls the helpers and suspendCatching from a second module on real suspension.",
              "steps": [
                {
                  "id": "a",
                  "name": "Test dependency of bottools-data-sqlite"
                },
                {
                  "id": "b",
                  "name": "The linkage test"
                }
              ],
              "finished": "2026-12-10T23:05:12Z",
              "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
            },
            {
              "id": "s6",
              "name": "Source guards",
              "state": "done",
              "rows": [
                "source-guards"
              ],
              "brief": "Switches on the call ban and the java.time import guard in the shared detekt configuration.",
              "steps": [
                {
                  "id": "a",
                  "name": "The two rules in detekt.yml"
                },
                {
                  "id": "b",
                  "name": "The sample projects' copy of the configuration"
                },
                {
                  "id": "c",
                  "name": "The gating tests"
                }
              ],
              "started": "2026-12-10T23:05:12Z",
              "finished": "2026-12-10T23:22:07Z",
              "report": "Stage s6 is built: the detekt configuration holds the two source guards, the ban on mapCatching and recoverCatching and the ban on importing java.time.Instant, Clock and Duration in bottools-core; the sample projects write the repository's configuration in full; and the gating tests check both guards, the folder the import guard names, and that the copy equals the file. The gating tests pass and both library modules pass their checks. The nested-build proofs are next."
            },
            {
              "id": "s7",
              "name": "Nested-build proofs",
              "state": "done",
              "rows": [
                "detekt-fixture",
                "source-guards"
              ],
              "brief": "Proves the two guards and the shipped shape of suspendCatching on sample projects.",
              "steps": [
                {
                  "id": "a",
                  "name": "Shipped-shape fixtures"
                },
                {
                  "id": "b",
                  "name": "The call-ban proof"
                },
                {
                  "id": "c",
                  "name": "The import-guard proof"
                }
              ],
              "started": "2026-12-10T23:22:07Z",
              "finished": "2026-12-13T04:14:06Z",
              "report": "Stage s7 is built: the nested-build proofs. The swallowed-cancellation integration tests now build with the repository's configuration and show that the body suspendCatching ships with is accepted while the same body with braces around its ensureActive call is reported. Two new integration test classes show that the call ban reports mapCatching and recoverCatching in main and test sources and leaves map and recover alone, and that the import guard reports the three banned java.time imports in a module named bottools-core and leaves a sibling module alone. All three classes pass. The documents are next."
            },
            {
              "id": "s8",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date.",
              "steps": [
                {
                  "id": "a",
                  "name": "README",
                  "state": "done",
                  "finished": "2026-12-13T04:25:06Z"
                },
                {
                  "id": "b",
                  "name": "CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-13T04:25:24Z"
                },
                {
                  "id": "c",
                  "name": "CONTRIBUTING",
                  "state": "done",
                  "finished": "2026-12-13T04:25:57Z"
                }
              ],
              "started": "2026-12-13T04:14:06Z",
              "finished": "2026-12-13T04:26:11Z",
              "report": "The README now says bottools-core holds the three stability markers and the failure model. The CHANGELOG has one entry under Unreleased, Added, for the failure base, the parse failure, the Result helpers, suspendCatching, the inheritance marker, the coroutines test library, the cross-module test and the two detekt guards. CONTRIBUTING names the three markers, updates the bottools-core row of the module table, and gains the rule on suspendCatching, the rule on the kotlin.time types and an item on what the detekt configuration holds. One deviation: the CHANGELOG entry and CONTRIBUTING also name the two default rules the detekt configuration loosens (InjectDispatcher for test sources, MaxLineLength for comment lines), which the plan's text for these documents does not list."
            },
            {
              "id": "s9",
              "name": "Verification",
              "state": "done",
              "rows": [
                "failure-base",
                "result-helpers",
                "suspend-catching",
                "inheritance-marker",
                "coroutines-test-entry",
                "cross-module-guard",
                "detekt-fixture",
                "source-guards",
                "abi-dump-and-version"
              ],
              "brief": "Runs every check and test the change exercises.",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the commands of section 8.3",
                  "state": "done",
                  "finished": "2026-12-13T04:33:16Z"
                }
              ],
              "started": "2026-12-13T04:26:11Z",
              "finished": "2026-12-13T04:33:21Z",
              "report": "Every command of the plan's section 8.3 passed. The check of bottools-core and the check of bottools-data-sqlite pass, the API dump check, detekt, Dokka and the component and integration tests of the two modules included. The detekt, detektMain and detektTest tasks of every library module pass with the two new rules. The umbrella's sources and javadoc jar checks and the aggregated API reference check pass. In build-logic, the gating tests pass, the seven nested-build integration classes that run a detekt task pass, and the configuration-cache reuse test passes. The contract table of suspendCatching renders in the generated API reference as one table with its six rows. Two points differ from the plan and are recorded as deviations: the generated API dump holds flatMap, foldFailure and suspendCatching under their own names and no line for recoverFailure, where the plan expects four mangled names; and Results.kt holds no note that the ensureActive line must not be reformatted, which the plan's risks section mentions and its file-by-file section does not."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-13T04:44:38Z",
          "ended": "2026-12-13T05:06:38Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T04:44:38Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T05:06:38Z",
              "findings": {
                "test": 7,
                "code": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/ca070e8d/tests/index.html",
              "note": "No defect in the production code; every test passes and none is skipped. Asked for: a component test of `suspendCatching` in which a cancelled caller receives the value of a block that finishes; the first two work commits passing the static analysis on their own, since the two loosened rules (`MaxLineLength` for comment lines, `InjectDispatcher` for test sources) arrive only with the third; the consequences matching the built ABI dump; and recorded decisions on the test sets the plan left open and on pinning the two loosened rules."
            }
          ]
        },
        {
          "since": "2026-12-13T07:35:14Z",
          "ended": "2026-12-13T07:53:14Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T07:35:14Z",
            "note": "Quality Review 2: running"
          },
          "detail": "The fixes the first review asked for are built and committed on the branch feat/issue-64-failure-foundations-2: foldFailure now throws a captured cancellation wrapped in an IllegalStateException, the core units have gating, deterministic and nonfunctional tests, the two loosened static-analysis rules are pinned and proved, and each of the first two commits passes on its own.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T07:53:14Z",
              "findings": {
                "test": 2,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/949b5d33/tests/index.html",
              "note": "No defect in the production code; all 231 tests pass, none is skipped, and each of the first two work commits now passes on its own. Asked for: a component test in which a cancellation captured as a failure passes through `recoverFailure` as a value, in `RecoverFailureTest`; two cancellation cases of the cross-module test, `ResultHelpersLinkageTest`, made independent of real elapsed time; and two corrections to the consequences document, which touch no Row."
            }
          ]
        },
        {
          "since": "2026-12-13T07:59:01Z",
          "ended": "2026-12-13T08:11:06Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T07:59:01Z",
            "note": "Quality Review 3: running"
          },
          "detail": "The four changes the second review asked for are committed: a component test of recoverFailure with a captured cancellation, the cross-module cancellation cases made independent of elapsed time, and two corrections to the consequences document.",
          "qa": [
            {
              "pass": 3,
              "verdict": "running",
              "date": "2026-12-13",
              "at": "2026-12-13T07:59:01Z",
              "findings": {}
            }
          ]
        },
        {
          "since": null,
          "ended": "2026-12-13T08:11:06Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "document",
            "at": "2026-12-13T08:12:41Z",
            "note": "0 of 7 tasks done"
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T08:11:06Z",
              "findings": {
                "test": 0,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dda89436/tests/index.html",
              "note": "No defect in the code or the tests; all 120 tests of the modules the fixes touched pass, none is skipped, and every test set is compliant. Two sentences of the record documents were corrected on the spot: the consequences document now names one more build-logic call site left as it is, `PublishedJvmVersionAttributeIntegrationTest`, which touches no Row; and the as-built record's deviation 4.8 now names both tests `RecoverFailureTest` holds beyond the plan's row, under its new heading, which the Row for the `Result` helpers now refers to."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-13T05:06:38Z",
          "ended": "2026-12-13T07:35:14Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T05:06:38Z",
            "note": "Quality Review 1: changes-requested"
          },
          "detail": "Every test passes and no declared test is skipped, and the review found no defect in the production code. It asks for one more component test of suspendCatching (a cancelled caller receives the value of a block that finishes), for the first two work commits to pass the static analysis on their own, for the consequences document to match the built ABI dump, and for recorded decisions on the test sets the plan did not settle and on pinning the two loosened static-analysis rules.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation"
          },
          "qa": [
            {
              "note": "No defect in the production code; every test passes and none is skipped. Asked for: a component test of `suspendCatching` in which a cancelled caller receives the value of a block that finishes; the first two work commits passing the static analysis on their own, since the two loosened rules (`MaxLineLength` for comment lines, `InjectDispatcher` for test sources) arrive only with the third; the consequences matching the built ABI dump; and recorded decisions on the test sets the plan left open and on pinning the two loosened rules.",
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T05:06:38Z",
              "findings": {
                "test": 7,
                "code": 4
              },
              "severity": {
                "minor": 2,
                "other": 9
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-13T07:53:14Z",
          "ended": "2026-12-13T07:59:01Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T07:53:14Z",
            "note": "Quality Review 2: changes-requested"
          },
          "detail": "All 231 tests pass with none skipped, each of the first two commits passes on its own, and the review found no defect in the production code. It asks for a component test that a captured cancellation passes through recoverFailure as a value, for two cross-module cancellation cases to stop depending on real elapsed time, and for two corrections to the consequences document.",
          "remediation": {
            "pass": 2,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T07:53:14Z",
              "findings": {
                "test": 2,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/949b5d33/tests/index.html",
              "note": "No defect in the production code; all 231 tests pass, none is skipped, and each of the first two work commits now passes on its own. Asked for: a component test in which a cancellation captured as a failure passes through `recoverFailure` as a value, in `RecoverFailureTest`; two cancellation cases of the cross-module test, `ResultHelpersLinkageTest`, made independent of real elapsed time; and two corrections to the consequences document, which touch no Row."
            }
          ]
        },
        {
          "since": "2026-12-13T08:11:06Z",
          "ended": "2026-12-13T08:24:21Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T08:11:06Z",
            "note": "Quality Review 3: changes-requested"
          },
          "detail": "Every test set is compliant and the code and tests are correct. Two sentences in the record documents were corrected on the spot: the consequences document now names one more build-logic call site, and deviation 4.8 of the as-built record now names both extra tests of RecoverFailureTest. Its heading changed with it, to \"4.8 RecoverFailureTest has two tests more than the plan's row\", so board references to the old heading's anchor need the new one.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot"
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T08:11:06Z",
              "findings": {
                "test": 0,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dda89436/tests/index.html",
              "note": "No defect in the code or the tests; all 120 tests of the modules the fixes touched pass, none is skipped, and every test set is compliant. Two sentences of the record documents were corrected on the spot: the consequences document now names one more build-logic call site left as it is, `PublishedJvmVersionAttributeIntegrationTest`, which touches no Row; and the as-built record's deviation 4.8 now names both tests `RecoverFailureTest` holds beyond the plan's row, under its new heading, which the Row for the `Result` helpers now refers to."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-13T08:11:06Z",
          "ended": "2026-12-13T08:11:06Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "document",
            "at": "2026-12-13T08:12:41Z",
            "note": "0 of 7 tasks done"
          },
          "detail": "main has not moved and no version moves. The inline documentation and the generated API reference of the change are being reviewed.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "current",
                "started": "2026-12-13T08:12:41Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "todo"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "todo"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "todo"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "todo"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "todo"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "todo"
              }
            ]
          }
        },
        {
          "since": "2026-12-13T08:24:21Z",
          "ended": "2026-12-13T09:22:52Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-13T09:20:40Z",
            "note": "7 of 7 tasks done"
          },
          "detail": "Document: 7 of 7 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-13T08:12:41Z",
                "finished": "2026-12-13T08:24:21Z",
                "report": "The review found seventeen documentation points, none in the API reference's build: six KDoc sentences that overstate or omit part of a contract, and line comments missing on the cancellation mechanics of the tests. They are being applied to the comments and KDoc only."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-13T08:24:21Z",
                "finished": "2026-12-13T08:48:12Z",
                "report": "The review's findings are applied to KDoc and line comments in nine files, with no change to behaviour or the ABI dump, and the Dokka build completes with no warning. The plan, the as-built record and the consequences are now being brought in line with what is built."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-13T08:48:12Z",
                "report": "The review's findings are applied to KDoc and line comments in nine files, with no change to behaviour or the ABI dump, and the Dokka build completes with no warning. The plan, the as-built record and the consequences are now being brought in line with what is built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-13T08:48:12Z",
                "finished": "2026-12-13T09:07:41Z",
                "report": "The as-built record now describes what is built, with eighteen deviations from the plan; the consequences name the known gaps and follow-ups; the phase and roadmap architecture each carry a dated note on foldFailure's wrap of a captured cancellation. The README and CHANGELOG already describe the change under Unreleased and no version moved, so neither changes. Headings of final-implementation.md changed: section 3.5 is now \"The nonfunctional bound\", section 3.6 is removed, sections 4.12 and 4.13 are replaced (their old anchors no longer exist; the import-group label is described in section 1 and the ABI dump in section 3.4, \"The compiled facade\"), and sections 4.16 to 4.18 are added, so board references to the removed anchors need repointing."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-13T09:07:41Z",
                "report": "The as-built record now describes what is built, with eighteen deviations from the plan; the consequences name the known gaps and follow-ups; the phase and roadmap architecture each carry a dated note on foldFailure's wrap of a captured cancellation. The README and CHANGELOG already describe the change under Unreleased and no version moved, so neither changes. Headings of final-implementation.md changed: section 3.5 is now \"The nonfunctional bound\", section 3.6 is removed, sections 4.12 and 4.13 are replaced (their old anchors no longer exist; the import-group label is described in section 1 and the ABI dump in section 3.4, \"The compiled facade\"), and sections 4.16 to 4.18 are added, so board references to the removed anchors need repointing."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-13T09:07:41Z",
                "finished": "2026-12-13T09:18:08Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-13T09:18:08Z",
                "finished": "2026-12-13T09:20:40Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-13T09:22:52Z",
          "ended": "2026-12-13T09:23:34Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-13T09:22:52Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-13T09:23:34Z",
          "ended": "2026-12-13T09:38:44Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-13T09:23:34Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "note": "No defect in the production code; every test passes and none is skipped. Asked for: a component test of `suspendCatching` in which a cancelled caller receives the value of a block that finishes; the first two work commits passing the static analysis on their own, since the two loosened rules (`MaxLineLength` for comment lines, `InjectDispatcher` for test sources) arrive only with the third; the consequences matching the built ABI dump; and recorded decisions on the test sets the plan left open and on pinning the two loosened rules.",
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-13",
        "at": "2026-12-13T05:06:38Z",
        "findings": {
          "test": 7,
          "code": 4
        },
        "severity": {
          "minor": 2,
          "other": 9
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/ca070e8d/tests/index.html"
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-13",
        "at": "2026-12-13T07:53:14Z",
        "findings": {
          "test": 2,
          "code": 2
        },
        "severity": {
          "minor": 2,
          "other": 2
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/949b5d33/tests/index.html",
        "note": "No defect in the production code; all 231 tests pass, none is skipped, and each of the first two work commits now passes on its own. Asked for: a component test in which a cancellation captured as a failure passes through `recoverFailure` as a value, in `RecoverFailureTest`; two cancellation cases of the cross-module test, `ResultHelpersLinkageTest`, made independent of real elapsed time; and two corrections to the consequences document, which touch no Row."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-13",
        "at": "2026-12-13T08:11:06Z",
        "findings": {
          "test": 0,
          "code": 2
        },
        "severity": {
          "minor": 2,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dda89436/tests/index.html",
        "note": "No defect in the code or the tests; all 120 tests of the modules the fixes touched pass, none is skipped, and every test set is compliant. Two sentences of the record documents were corrected on the spot: the consequences document now names one more build-logic call site left as it is, `PublishedJvmVersionAttributeIntegrationTest`, which touches no Row; and the as-built record's deviation 4.8 now names both tests `RecoverFailureTest` holds beyond the plan's row, under its new heading, which the Row for the `Result` helpers now refers to."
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
        "step": "implementation",
        "since": "2026-12-07T01:50:18Z",
        "ended": "2026-12-07T04:45:50Z",
        "by": "halted"
      }
    ],
    "outages": [
      {
        "step": "implementation",
        "since": "2026-12-07T05:12:26Z",
        "ended": "2026-12-07T18:13:01Z",
        "reason": "The computer was shut down; the run is taken up again from its handoff."
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-13T08:12:41Z",
          "finished": "2026-12-13T08:24:21Z",
          "report": "The review found seventeen documentation points, none in the API reference's build: six KDoc sentences that overstate or omit part of a contract, and line comments missing on the cancellation mechanics of the tests. They are being applied to the comments and KDoc only."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-13T08:24:21Z",
          "finished": "2026-12-13T08:48:12Z",
          "report": "The review's findings are applied to KDoc and line comments in nine files, with no change to behaviour or the ABI dump, and the Dokka build completes with no warning. The plan, the as-built record and the consequences are now being brought in line with what is built."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-13T08:48:12Z",
          "report": "The review's findings are applied to KDoc and line comments in nine files, with no change to behaviour or the ABI dump, and the Dokka build completes with no warning. The plan, the as-built record and the consequences are now being brought in line with what is built."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-13T08:48:12Z",
          "finished": "2026-12-13T09:07:41Z",
          "report": "The as-built record now describes what is built, with eighteen deviations from the plan; the consequences name the known gaps and follow-ups; the phase and roadmap architecture each carry a dated note on foldFailure's wrap of a captured cancellation. The README and CHANGELOG already describe the change under Unreleased and no version moved, so neither changes. Headings of final-implementation.md changed: section 3.5 is now \"The nonfunctional bound\", section 3.6 is removed, sections 4.12 and 4.13 are replaced (their old anchors no longer exist; the import-group label is described in section 1 and the ABI dump in section 3.4, \"The compiled facade\"), and sections 4.16 to 4.18 are added, so board references to the removed anchors need repointing."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-13T09:07:41Z",
          "report": "The as-built record now describes what is built, with eighteen deviations from the plan; the consequences name the known gaps and follow-ups; the phase and roadmap architecture each carry a dated note on foldFailure's wrap of a captured cancellation. The README and CHANGELOG already describe the change under Unreleased and no version moved, so neither changes. Headings of final-implementation.md changed: section 3.5 is now \"The nonfunctional bound\", section 3.6 is removed, sections 4.12 and 4.13 are replaced (their old anchors no longer exist; the import-group label is described in section 1 and the ABI dump in section 3.4, \"The compiled facade\"), and sections 4.16 to 4.18 are added, so board references to the removed anchors need repointing."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-13T09:07:41Z",
          "finished": "2026-12-13T09:18:08Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-13T09:18:08Z",
          "finished": "2026-12-13T09:20:40Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-07",
      "ref": "research/README.md",
      "note": "one question, on detekt 2.0.0-alpha.6's `ForbiddenMethodCall` and `ForbiddenImport`, with its findings file; 23 load-bearing claims and one added claim on the 2.5 standard library re-read at their sources, all holding; every other input cited from #4's findings, at the versions the build pins"
    },
    {
      "column": "gap",
      "label": "Research verified, in #4's run",
      "date": "2026-12-06",
      "ref": "../research/README.md",
      "note": "written on this board at sized from #4's research summary (failures and the Result helpers, suspendCatching, the implementation opt-in, time) and architecture §2.1, with this unit's row in §13.1"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.1, §7.2, §7.11, its assumptions (§3), non-goals (§4) and alternatives (§12); this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-07",
      "ref": "plan.md",
      "note": "nine stages, from the failure base to the verification, with the consequences; the plan adds the options it weighed on the parse failure's cause, the helpers' contracts, the receiver form of `suspendCatching`, a module-wide opt-in, the KT-92303 control, the rule-off configuration, and the guards' entries, copy and proofs"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-13",
      "ref": "PR #73",
      "note": "merged as d08368e"
    }
  ],
  "trail": [
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Research started: `detekt-forbidden-rules`"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Research returned: `detekt-forbidden-rules`",
      "ref": "research/detekt-forbidden-rules.md"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Verification started: 1 finding"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's slice still fits the code at 84ed6ea: every place it cites holds, no sibling unit has landed, and detekt 2.0.0-alpha.6 carries both source guards."
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft holds the failure base, the parse failure, the Result helpers, suspendCatching and the inheritance marker with their component tests, the cross-module guard, the two detekt guards with their gating and nested-build proofs, and the document updates, in ten stages."
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check found that the stages adding public API left the ABI dump to a later stage, that the rule-off detekt configuration would also switch the two new guards off, and that the seam with the test-fixtures unit's detekt edits was not pinned; each was fixed in the plan, which is accepted."
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records the new public API of bottools-core and its ABI dump, the reach of the shared detekt configuration over every library module and every sample build, the contracts with the sibling units, eight known gaps and six follow-ups."
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Branch `feat/issue-64-failure-foundations` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Halted at implementation: waiting on you (the implementation of the plan)"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "s1 done; s2 current: Result helpers and suspendCatching"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "s2 done; s3 current: Inheritance marker"
    },
    {
      "date": "2026-12-10",
      "column": "built",
      "label": "s5 done; s6 current: Source guards"
    },
    {
      "date": "2026-12-10",
      "column": "built",
      "label": "s6 done; s7 current: Nested-build proofs"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "s7 done; s8 current: Documents"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "s8 done; s9 current: Verification"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Implementation done (9 stages); Quality Review next"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 1: changes requested, 11 findings (2 minor, 9 other; 7 test, 4 code)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 2: changes requested, 4 findings (2 minor, 2 other; 2 test, 2 code)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: 0 of 7 tasks done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 3: changes requested, 2 findings (2 minor; 2 code)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Landed in PR #73, merge d08368e",
      "ref": "PR #73"
    }
  ],
  "rows": [
    {
      "id": "failure-base",
      "group": "Code",
      "name": "The failure base and the parse failure",
      "system": "failure-and-result",
      "where": "`bottools-core`: `com.spartanlabs.bottools.failure`",
      "gap": {
        "kind": "missing",
        "summary": "No expected failure has a base to extend. The module's main sources are the two stability markers and its ABI dump holds only them, so no later unit has a common type to fail with and no kind exists for text that does not parse.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — the ABI dump holds the two markers only",
          "`../research/README.md:517` — expected failures stay `kotlin.Result` carrying stackless subclasses of one base",
          "`../architecture.md:76` — the module's only main sources are the two stability markers"
        ],
        "source": "../research/README.md, Failures and the Result helpers",
        "link": "../research/README.md#failures-and-the-result-helpers"
      },
      "options": [
        {
          "id": "stackless-abstract-base",
          "name": "An abstract `BotToolsException` whose protected four-argument constructor turns the stack trace off, and an open `ValueFormatException` that names what was expected, never the input",
          "verdict": "accepted",
          "why": "A cause keeps its own frames, the base stays open to other modules, applications and plugins, and a secret's text cannot reach a message.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "fill-in-stack-trace",
          "name": "A stackless base by overriding `fillInStackTrace`",
          "verdict": "declined",
          "why": "It leaves an initialisation-order trap and adds a public member; the four-argument constructor has neither.",
          "source": "../research/README.md, Failures and the Result helpers",
          "link": "../research/README.md#failures-and-the-result-helpers"
        },
        {
          "id": "either-or-sealed-failures",
          "name": "An `Either` or two-parameter result type, or a sealed failure hierarchy",
          "verdict": "declined",
          "why": "Other modules add stores and failure kinds; `kotlin.Result` with one open base is what the parent design fixed.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "value-format-with-cause",
          "name": "`ValueFormatException` with a `cause` or an input parameter",
          "verdict": "declined",
          "why": "A parser's own exception quotes the input in its message, so carrying it as a cause, or the input itself, would let a secret's text reach a message.",
          "source": "plan.md §6.1",
          "link": "plan.md#61-the-failure-base-and-parse-failure"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`BotToolsException` is abstract, with a protected constructor that takes a message and an optional cause.",
            "ref": "plan.md#61-the-failure-base-and-parse-failure",
            "excerpt": {
              "ref": "plan.md#61-the-failure-base-and-parse-failure",
              "heading": "6.1 The failure base and parse failure",
              "paragraph": "Stage s1. Both classes are Stable Core.",
              "hash": "6fc361013e8a"
            }
          },
          {
            "text": "Every `BotToolsException` is stackless and keeps suppression on.",
            "ref": "plan.md#61-the-failure-base-and-parse-failure",
            "excerpt": {
              "ref": "plan.md#61-the-failure-base-and-parse-failure",
              "heading": "6.1 The failure base and parse failure",
              "paragraph": "Stage s1. Both classes are Stable Core.",
              "hash": "6fc361013e8a"
            }
          },
          {
            "text": "`ValueFormatException` is an open kind for text that does not parse, and carries only `expected`, the phrase for what was expected.",
            "ref": "plan.md#61-the-failure-base-and-parse-failure",
            "excerpt": {
              "ref": "plan.md#61-the-failure-base-and-parse-failure",
              "heading": "6.1 The failure base and parse failure",
              "paragraph": "Stage s1. Both classes are Stable Core.",
              "hash": "6fc361013e8a"
            }
          },
          {
            "text": "`ValueFormatException` has no cause and never holds or quotes the input.",
            "ref": "plan.md#61-the-failure-base-and-parse-failure",
            "excerpt": {
              "ref": "plan.md#61-the-failure-base-and-parse-failure",
              "heading": "6.1 The failure base and parse failure",
              "paragraph": "Stage s1. Both classes are Stable Core.",
              "hash": "6fc361013e8a"
            }
          },
          {
            "text": "A blank `expected` throws `IllegalArgumentException`.",
            "ref": "plan.md#61-the-failure-base-and-parse-failure",
            "excerpt": {
              "ref": "plan.md#61-the-failure-base-and-parse-failure",
              "heading": "6.1 The failure base and parse failure",
              "paragraph": "Stage s1. Both classes are Stable Core.",
              "hash": "6fc361013e8a"
            }
          }
        ],
        "defense": "One abstract, stackless base lets every module, application and plugin add failure kinds carried in `kotlin.Result`, while a cause passed to it keeps its own frames. `ValueFormatException` names only what was expected, so no parse failure can quote the text it was given; the later units that parse text build on exactly this shape.",
        "steps": [
          {
            "id": "s1.a",
            "what": "Write `BotToolsException`, abstract, with a protected constructor over the four-argument `Exception` constructor that turns the stack trace off, and its component test.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt"
            ],
            "check": "`BotToolsExceptionTest` passes in `./gradlew :bottools-core:check`",
            "link": "plan.md#61-the-failure-base-and-parse-failure"
          },
          {
            "id": "s1.b",
            "what": "Write `ValueFormatException`, open, with the one parameter `expected` and its `require` on a blank phrase, and its component test.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt"
            ],
            "check": "`ValueFormatExceptionTest` passes in `./gradlew :bottools-core:check`",
            "link": "plan.md#61-the-failure-base-and-parse-failure"
          }
        ],
        "tests": [
          "component — `BotToolsExceptionTest`: the stack trace is empty when built, after a throw and after `fillInStackTrace()`; a cause keeps its own frames; a suppressed exception is recorded; the class is abstract and its constructors protected",
          "component — `ValueFormatExceptionTest`: `expected` is kept and the message is exact; there is no cause; a blank `expected` throws `IllegalArgumentException`; the kind is stackless and open to a subclass",
          "integration — `ResultHelpersLinkageTest`: a subclass declared in another module reaches the protected constructor"
        ],
        "risks": [
          "A log of a failure with no cause shows its type and message only: a kind that wraps lower-level behaviour must pass the cause, as the KDoc says",
          "`ValueFormatException` cannot stop a caller from putting the input into `expected`; its KDoc says never to, and the later codecs pass constant phrases",
          "Coroutine stack-trace recovery in debug mode cannot give a stackless instance frames; it touches only a failure rethrown across a suspension, and no contract changes"
        ],
        "source": "plan.md §6.1",
        "link": "plan.md#61-the-failure-base-and-parse-failure"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The blank-check message reads \"The expected value must not be blank\" in place of the planned \"expected must not be blank\"; the check and its `IllegalArgumentException` are as planned.",
            "why": "The message is written as a sentence in words, the form of the repository's other precondition messages, such as those in `build-logic`.",
            "when": "s1",
            "ref": "final-implementation.md#41-the-blank-checks-message-is-a-full-sentence"
          },
          {
            "what": "`BotToolsException` suppresses detekt's `AbstractClassCanBeConcreteClass`, the rule that reports an abstract class with no abstract member.",
            "why": "The class is abstract with no abstract member by design, as planned: a bare instance has no meaning, only a kind does, and the rule would otherwise fail the module's checks.",
            "when": "s1",
            "ref": "final-implementation.md#42-bottoolsexception-suppresses-detekts-abstractclasscanbeconcreteclass"
          },
          {
            "what": "`BotToolsExceptionTest` builds its instances as anonymous subclasses, `object : BotToolsException(\"probe\", cause) {}`, where the plan's row for the test reads \"a subclass declared in the test\".",
            "why": "One test can then build a kind that passes no cause and check the default of the base's own constructor, with no second named class; every behaviour of the row is tested.",
            "when": "s1",
            "ref": "final-implementation.md#47-bottoolsexceptiontest-builds-its-kinds-as-anonymous-subclasses"
          },
          {
            "what": "The failure base and the parse failure gained tests in three more sets: a gating test of each, a deterministic test of `ValueFormatException` over six phrases, and a nonfunctional test that a stackless failure built deep in a call stack costs a small fraction of a traced exception.",
            "why": "Quality Review 1 asked for decisions on the test sets the plan left open; the plan's remediation tests each unit in every set that applies to it.",
            "when": "r4",
            "ref": "29718b2"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt"
        ],
        "tests": "gating — `BotToolsExceptionGatingTest` and `ValueFormatExceptionGatingTest` (1 test each); component — `BotToolsExceptionTest` (9 tests) and `ValueFormatExceptionTest` (11 tests); deterministic — `ValueFormatExceptionDeterministicTest` (1 test, over six phrases); nonfunctional — `BotToolsExceptionNonFunctionalTest` (1 test, a stackless failure against a traced one); integration — `ResultHelpersLinkageTest`, whose failure kind reaches the protected constructor from `bottools-data-sqlite`; all passing in Quality Review 3",
        "statements": [
          {
            "text": "`BotToolsException` was built abstract, with one protected constructor `(message: String?, cause: Throwable? = null)`; it declares no member and carries `@Suppress(\"AbstractClassCanBeConcreteClass\")` under a one-line reason, as detekt's default rule reports an abstract class with no abstract member.",
            "state": "amended",
            "ref": "final-implementation.md#42-bottoolsexception-suppresses-detekts-abstractclasscanbeconcreteclass",
            "excerpt": {
              "ref": "final-implementation.md#42-bottoolsexception-suppresses-detekts-abstractclasscanbeconcreteclass",
              "heading": "4.2 `BotToolsException` suppresses detekt's `AbstractClassCanBeConcreteClass`",
              "paragraph": "Departs from: `plan.md` §6.1, whose code for `BotToolsException` carries no annotation. · As built: the class carries `@Suppress(\"AbstractClassCanBeConcreteClass\")`, under the one-line reason \"Abstract with no abstract member by design: a bare instance has no meaning, only a kind does.\" · Reasoning: detekt's default rule fires on an abstract class that declares no abstract member, and that is this class's design: it declares no member, and a feature release never adds an abstract one. Suppressing the rule on the class, with its reason beside it, was chosen during the build; the rule stays on …",
              "hash": "af82e671f546"
            }
          },
          {
            "text": "Its constructor calls `Exception(message, cause, true, false)`, so every instance is stackless and keeps suppression on.",
            "state": "as-planned"
          },
          {
            "text": "`ValueFormatException` was built as an open class whose one public property is `expected`.",
            "state": "as-planned"
          },
          {
            "text": "It has no cause, and its message is `The text is not valid: expected ` followed by `expected`, never the input.",
            "state": "as-planned"
          },
          {
            "text": "A blank `expected` throws `IllegalArgumentException`, with the message `The expected value must not be blank` in place of the planned `expected must not be blank`.",
            "state": "amended",
            "ref": "final-implementation.md#41-the-blank-checks-message-is-a-full-sentence",
            "excerpt": {
              "ref": "final-implementation.md#41-the-blank-checks-message-is-a-full-sentence",
              "heading": "4.1 The blank check's message is a full sentence",
              "paragraph": "Departs from: `plan.md` §6.1, whose code for `ValueFormatException` gives the `require` message `expected must not be blank`. · As built: the message is `The expected value must not be blank`. · Reasoning: the fuller wording was chosen during the build. Nothing reads the text: `ValueFormatExceptionTest` asserts the exception's type for each blank phrase, and the units that build on the class depend on the type alone (plan §11). · What that part of the plan was based on: the failure model of architecture §7.2, which sets that a precondition violation throws `IllegalArgumentException` and gives …",
              "hash": "9b44a134bdb0"
            }
          }
        ]
      }
    },
    {
      "id": "result-helpers",
      "group": "Code",
      "name": "The `Result` helpers",
      "system": "failure-and-result",
      "where": "`bottools-core`: `com.spartanlabs.bottools.result`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing handles a `Result` beyond the standard library. Its `mapCatching` and `recoverCatching` both call `runCatching`, so around a suspending lambda they catch the caller's cancellation, and no function narrows a failure to the library's base or recovers one kind while passing the others through.",
        "evidence": [
          "`../research/README.md:543` — `mapCatching` and `recoverCatching` both call `runCatching`",
          "`../research/README.md:74` — `runCatching` catches the `CancellationException` that cancels the caller",
          "`bottools-core/api/bottools-core.api:1` — no function in the module's public surface"
        ],
        "source": "../research/README.md, Failures and the Result helpers",
        "link": "../research/README.md#failures-and-the-result-helpers"
      },
      "options": [
        {
          "id": "public-non-suspend-inline",
          "name": "`foldFailure`, `flatMap` and `recoverFailure<F>` as public, non-suspend `inline` functions that reach no non-public declaration",
          "verdict": "accepted",
          "why": "KT-92303 does not reach non-suspend `inline` helpers: 29 cross-module shapes pass in the builds where the issue's sample fails.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "suspending-inline-helper",
          "name": "A suspending `inline` helper",
          "verdict": "declined",
          "why": "A `suspend inline` function returning `Result`, called from another module, hands back a boxed `Result` (KT-92303); the library publishes none.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "stdlib-catching",
          "name": "The standard library's `mapCatching` and `recoverCatching`",
          "verdict": "declined",
          "why": "Both call `runCatching`, so used with a suspending lambda they swallow the caller's cancellation; a guard bans them in library code.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "helper-contracts",
          "name": "A `contract` block on each helper",
          "verdict": "declined",
          "why": "Left out for now: an inline body already binds the library to `Result.fold` and `BotToolsException`, and a contract can be added later without breaking source or binary compatibility.",
          "source": "plan.md §4",
          "link": "plan.md#no-contract-blocks-on-the-helpers"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`foldFailure`, `flatMap` and `recoverFailure` are public, non-suspend `inline` functions with no `contract`.",
            "ref": "plan.md#62-the-result-helpers",
            "excerpt": {
              "ref": "plan.md#62-the-result-helpers",
              "heading": "6.2 The `Result` helpers",
              "paragraph": "Stage s2. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt` (new; the JVM facade is `ResultsKt`, part of the binary contract from the first release). The three helpers are `public`, non-suspend `inline`, reach no non-public declaration (so none needs `@PublishedApi`), and declare no `contract`:",
              "hash": "cf187c354507"
            }
          },
          {
            "text": "`foldFailure` rethrows a failure that is not a `BotToolsException`, the same instance.",
            "ref": "plan.md#62-the-result-helpers",
            "excerpt": {
              "ref": "plan.md#62-the-result-helpers",
              "heading": "6.2 The `Result` helpers",
              "paragraph": "Stage s2. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt` (new; the JVM facade is `ResultsKt`, part of the binary contract from the first release). The three helpers are `public`, non-suspend `inline`, reach no non-public declaration (so none needs `@PublishedApi`), and declare no `contract`:",
              "hash": "cf187c354507"
            }
          },
          {
            "text": "`recoverFailure` passes every failure that is not its kind through as a value.",
            "ref": "plan.md#62-the-result-helpers",
            "excerpt": {
              "ref": "plan.md#62-the-result-helpers",
              "heading": "6.2 The `Result` helpers",
              "paragraph": "Stage s2. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt` (new; the JVM facade is `ResultsKt`, part of the binary contract from the first release). The three helpers are `public`, non-suspend `inline`, reach no non-public declaration (so none needs `@PublishedApi`), and declare no `contract`:",
              "hash": "cf187c354507"
            }
          },
          {
            "text": "An exception thrown by a helper's lambda propagates and is not captured.",
            "ref": "plan.md#56-error-handling-signature-by-signature",
            "excerpt": {
              "ref": "plan.md#56-error-handling-signature-by-signature",
              "heading": "5.6 Error handling, signature by signature",
              "paragraph": "Principles: an expected failure is a `Result.failure` holding a `BotToolsException`; a precondition violation by the calling code throws `IllegalArgumentException`; cancellation propagates, and a cancellation captured as a failure that reaches the end of a chain is thrown wrapped, so it fails the coroutine; an `Error` is never caught.",
              "hash": "c0657255e933"
            }
          }
        ],
        "defense": "Non-suspend `inline` helpers keep lambdas that suspend working at the call site, and KT-92303 does not reach them: 65 of 68 cross-module probes pass, the three that fail being that issue's controls. The asymmetry is deliberate: `foldFailure` ends a chain and rethrows a failure that is no `BotToolsException`, which has nowhere else to go, while `recoverFailure` returns a `Result` and passes it through.",
        "steps": [
          {
            "id": "s2.b",
            "what": "Write `Results.kt` with `foldFailure`, `flatMap` and `recoverFailure`, public, non-suspend and `inline`, reaching no non-public declaration.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt"
            ],
            "check": "`./gradlew :bottools-core:check` passes, Dokka included",
            "link": "plan.md#62-the-result-helpers"
          },
          {
            "id": "s2.c",
            "what": "Write one component test class per helper.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt"
            ],
            "check": "the three classes pass",
            "link": "plan.md#81-component-set-bottools-core"
          }
        ],
        "tests": [
          "component — `FoldFailureTest`: `onFailure` receives the same `BotToolsException`; a foreign failure is rethrown, the same instance, with neither callback run; an exception from a callback propagates",
          "component — `FlatMapTest`: a success chains; a failure skips `transform` and is returned as the same instance; an exception from `transform` propagates",
          "component — `RecoverFailureTest`: an `F` failure and a subclass of it are recovered; any other failure passes through as a value; a success is kept",
          "integration — `ResultHelpersLinkageTest`: each helper called from `bottools-data-sqlite` with lambdas that really suspend"
        ],
        "risks": [
          "Public inline bodies are binary commitments: changing `Result.fold` or `BotToolsException` breaks callers compiled against them",
          "KT-92303 is open with no fix version; the cross-module guard runs on every Kotlin move, and a helper that fails it becomes non-inline before `1.0.0`",
          "A `recoverFailure` call that names the kind must name the value type too; the KDoc example gives the type through the lambda's parameter"
        ],
        "source": "plan.md §6.2",
        "link": "plan.md#62-the-result-helpers"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt"
        ],
        "tests": "gating — `ResultsGatingTest` (1 test, the four functions chained); component — `FoldFailureTest` (8 tests), `FlatMapTest` (6 tests) and `RecoverFailureTest` (9 tests); deterministic — `ResultsDeterministicTest` (3 tests, one for each helper); integration — `ResultHelpersLinkageTest` (19 of its 29 tests: 7 of `flatMap`, 6 of `recoverFailure`, 6 of `foldFailure`); all passing in Quality Review 3",
        "statements": [
          {
            "text": "`foldFailure`, `flatMap` and `recoverFailure` were built in `Results.kt`, on the facade `ResultsKt`, as public, non-suspend `inline` functions with no `contract`, with the bodies the plan gives.",
            "state": "as-planned"
          },
          {
            "text": "`foldFailure` rethrows a failure that is no `BotToolsException`, the same instance, but for a captured `CancellationException`, which it throws as the cause of a new `IllegalStateException`, so the coroutine that folds it fails instead of ending as if it had been cancelled.",
            "state": "amended"
          },
          {
            "text": "`recoverFailure` passes every failure that is not its kind through as a value; its test holds two cases beyond the plan's row: `transform` receives the same failure instance, and a captured cancellation comes back as the same instance and is not thrown.",
            "state": "amended",
            "ref": "final-implementation.md#48-recoverfailuretest-has-two-tests-more-than-the-plans-row",
            "excerpt": {
              "ref": "final-implementation.md#48-recoverfailuretest-has-two-tests-more-than-the-plans-row",
              "heading": "4.8 `RecoverFailureTest` has two tests more than the plan's row",
              "paragraph": "Departs from: `plan.md` §8.1, the row for `RecoverFailureTest`. · As built: beside the row's behaviours, the test `the transform receives the same failure instance` asserts that `transform` is handed the failure the result holds, and the test `a captured cancellation passes through as a value` asserts that a captured `CancellationException` comes back as the same instance and is not thrown. · Reasoning: the first pins for `recoverFailure` what the row for `FoldFailureTest` pins for `onFailure`: the callback receives the same instance, not a copy. The second pins the sentence of …",
              "hash": "ba8338a020dd"
            }
          },
          {
            "text": "An exception thrown by a helper's lambda propagates, and `ResultHelpersLinkageTest` called each helper from `bottools-data-sqlite` with lambdas that really suspend.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`RecoverFailureTest` holds one test beyond the plan's row, `the transform receives the same failure instance`.",
            "why": "It pins for `recoverFailure` what `FoldFailureTest` pins for `onFailure`: the callback receives the same instance, not a copy.",
            "when": "s2",
            "ref": "final-implementation.md#48-recoverfailuretest-has-two-tests-more-than-the-plans-row"
          },
          {
            "what": "`foldFailure` throws a captured `CancellationException` as the cause of a new `IllegalStateException`, with the message \"A captured CancellationException reached foldFailure as a failure; map it to a failure kind instead.\"; its KDoc gains a `@throws IllegalStateException`, and the KDocs of `recoverFailure` and `suspendCatching` name the wrap. The signature and the ABI dump are unchanged.",
            "why": "Quality Review 1: a captured cancellation that reached the end of a chain ended the coroutine as if it had been cancelled; the plan's remediation makes that coroutine fail instead.",
            "when": "r1",
            "ref": "54039b6"
          },
          {
            "what": "`FoldFailureTest` gained two cases: a captured cancellation is thrown wrapped, its cause the same instance, and neither callback runs; and a timeout captured by `suspendCatching` fails the coroutine that folds it. `ResultsGatingTest` chains the four functions, and `ResultsDeterministicTest` holds one case for each helper.",
            "why": "They pin the wrap, and test the helpers in the gating and deterministic sets the plan left open.",
            "when": "r1, r4",
            "ref": "29718b2"
          },
          {
            "what": "`RecoverFailureTest` gained `a captured cancellation passes through as a value`.",
            "why": "Quality Review 2 asked for it: it pins the sentence of `recoverFailure`'s KDoc that sets it against the wrap in `foldFailure`.",
            "when": "Quality Review 2",
            "ref": "26e0473"
          }
        ]
      }
    },
    {
      "id": "suspend-catching",
      "group": "Code",
      "name": "`suspendCatching`",
      "system": "failure-and-result",
      "where": "`bottools-core`: `com.spartanlabs.bottools.result`",
      "gap": {
        "kind": "missing",
        "summary": "No function wraps a suspend call in a `Result` without swallowing the caller's cancellation. The build switches detekt's `SuspendFunSwallowedCancellation` on, and the only shape its test accepts rethrows every `CancellationException`, which turns an inner timeout into a silent cancellation of the caller.",
        "evidence": [
          "`config/detekt/detekt.yml:5` — `SuspendFunSwallowedCancellation` switched on",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt:236` — the rethrow-first compliant fixture",
          "`../research/README.md:74` — library code never wraps a suspend call in `runCatching`"
        ],
        "source": "../research/README.md, suspendCatching",
        "link": "../research/README.md#suspendcatching"
      },
      "options": [
        {
          "id": "ensure-active-first",
          "name": "A non-inline `suspendCatching` that checks the caller's job with `ensureActive()` first in its `catch`, public at Stable Core",
          "signature": "suspend fun <T> suspendCatching(block: suspend () -> T): Result<T>",
          "verdict": "accepted",
          "why": "Its contract rests on the calling coroutine's own job state alone, the idiom kotlinx.coroutines 1.11.0 documents and the shape detekt's rule accepts; six cancellation cases across modules give the results it states.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "rethrow-every-cancellation",
          "name": "`suspendCatching` that rethrows every `CancellationException`",
          "verdict": "declined",
          "why": "An inner timeout, a cancelled `Deferred` or a stray `CancellationException` would become a silent cancellation of the caller; it protects only a wrapped `Flow` `emit`, which the library's blocks almost never contain.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "suspend-inline",
          "name": "`suspendCatching` as `suspend inline`",
          "verdict": "declined",
          "why": "It is the shape KT-92303 breaks across modules, and an inlined body cannot be fixed without recompiling its callers.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "library-only-suspend-catching",
          "name": "`suspendCatching` kept for the library's own modules, behind a marker of their own or as a private copy in each",
          "verdict": "declined",
          "why": "Applications and plugin authors make the same suspend calls, so the function is offered to them, public beside the `Result` helpers.",
          "source": "../architecture.md §1.1",
          "link": "../architecture.md#11-what-the-unit-must-achieve"
        },
        {
          "id": "experimental-suspend-catching",
          "name": "`suspendCatching` Experimental until an application has shipped against it",
          "verdict": "declined",
          "why": "Its contract rests on the calling coroutine's own job state alone, the one point every source agrees on, and the component tests pin each case; Experimental would put an opt-in on every call site.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "scoped-detekt-excludes",
          "name": "detekt's `TooGenericExceptionCaught` silenced by a rule-scoped `excludes` entry in `config/detekt/detekt.yml` instead of a `@Suppress` on the function",
          "verdict": "declined",
          "why": "It ties the configuration to one file's path and must restate the rule's default test paths; the function catches every `Exception` by contract, so it carries the suppression with a one-line reason.",
          "source": "../research/README.md, suspendCatching",
          "link": "../research/README.md#suspendcatching"
        },
        {
          "id": "receiver-form",
          "name": "A receiver form, `T.suspendCatching`",
          "verdict": "declined",
          "why": "It adds an extension on every type for no gain.",
          "source": "plan.md §6.3",
          "link": "plan.md#63-suspendcatching"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`suspendCatching` is a public, non-inline suspend function that returns a `Result`.",
            "ref": "plan.md#63-suspendcatching",
            "excerpt": {
              "ref": "plan.md#63-suspendcatching",
              "heading": "6.3 `suspendCatching`",
              "paragraph": "Stage s2, in the same file:",
              "hash": "8dd1561b8547"
            }
          },
          {
            "text": "The first statement of its `catch` is `if (e is CancellationException) currentCoroutineContext().ensureActive()`, so the caller's own cancellation is thrown.",
            "ref": "plan.md#63-suspendcatching",
            "excerpt": {
              "ref": "plan.md#63-suspendcatching",
              "heading": "6.3 `suspendCatching`",
              "paragraph": "Stage s2, in the same file:",
              "hash": "8dd1561b8547"
            }
          },
          {
            "text": "A `CancellationException` thrown while the caller is still active is returned as a failure.",
            "ref": "plan.md#63-suspendcatching",
            "excerpt": {
              "ref": "plan.md#63-suspendcatching",
              "heading": "6.3 `suspendCatching`",
              "paragraph": "Stage s2, in the same file:",
              "hash": "8dd1561b8547"
            }
          },
          {
            "text": "An `Error` is never caught.",
            "ref": "plan.md#63-suspendcatching",
            "excerpt": {
              "ref": "plan.md#63-suspendcatching",
              "heading": "6.3 `suspendCatching`",
              "paragraph": "Stage s2, in the same file:",
              "hash": "8dd1561b8547"
            }
          },
          {
            "text": "`TooGenericExceptionCaught` is suppressed on the function, with a one-line reason above it.",
            "ref": "plan.md#63-suspendcatching",
            "excerpt": {
              "ref": "plan.md#63-suspendcatching",
              "heading": "6.3 `suspendCatching`",
              "paragraph": "Stage s2, in the same file:",
              "hash": "8dd1561b8547"
            }
          }
        ],
        "defense": "Its contract rests on the calling coroutine's own job state, the one point every source agrees on, so an inner timeout or a cancelled `Deferred` comes back as a failure instead of silently cancelling the caller. Being non-inline, it avoids the shape KT-92303 breaks and can be corrected in a bug-fix release without recompiling callers; the exact first statement of its `catch` is the shape detekt's swallowed-cancellation rule accepts.",
        "steps": [
          {
            "id": "s2.b",
            "what": "Add `suspendCatching` to `Results.kt`, its `catch` opening with the `ensureActive` statement, under `@Suppress(\"TooGenericExceptionCaught\")` with its one-line reason.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt"
            ],
            "check": "`detektMain` reports nothing on `Results.kt` in `./gradlew :bottools-core:check`",
            "link": "plan.md#63-suspendcatching"
          },
          {
            "id": "s2.d",
            "what": "Write the component test of every case of the contract, on the coroutines test library and with no `try`/`catch`.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt"
            ],
            "check": "`SuspendCatchingTest` passes",
            "link": "plan.md#81-component-set-bottools-core"
          }
        ],
        "tests": [
          "component — `SuspendCatchingTest`: the eleven cases of the contract on `runTest`, from a value and a captured `IOException` to the caller's own cancellation, an inner `withTimeout`, the `await` of a cancelled `Deferred` and an `Error` that propagates",
          "integration — `ResultHelpersLinkageTest`: the cancellation cases again, called from another module on both contexts",
          "integration — `DetektSuspendFunSwallowedCancellationIntegrationTest`: the body as it ships is accepted by detekt"
        ],
        "risks": [
          "The accepted shape is textual: a reformat of the first statement of the `catch` fails `detektMain`, so the KDoc and a comment say it must not be reformatted",
          "A cancelled caller still gets the block's value or failure back when the block threw no `CancellationException`; the cancellation is seen at its next suspension point, as the contract states and a test pins",
          "Should the `@Suppress` not pass the full `check` as it passed the scratch build, a scoped `excludes` entry for `Results.kt` takes its place"
        ],
        "source": "plan.md §6.3",
        "link": "plan.md#63-suspendcatching"
      },
      "asBuilt": {
        "state": "deviated",
        "summary": null,
        "changes": [
          {
            "what": "The shared detekt configuration exempts comment lines from `MaxLineLength` (`excludeCommentStatements: true` under a new `style:` key), and its header comment now reads \"Only overrides live here\".",
            "why": "The KDoc's contract table has rows longer than the line-length limit, and a table row cannot wrap.",
            "when": "s2",
            "ref": "final-implementation.md#43-maxlinelength-leaves-comment-lines-alone"
          },
          {
            "what": "The note that the first statement of its `catch` must not be reformatted is the second sentence of the line comment above `suspendCatching`; the KDoc carries none, and no comment sits inside the `catch`, where the plan's risks section asks for the note in the KDoc and in a comment above the line.",
            "why": "The note is for whoever maintains the function, not for its callers, so it belongs in a comment and not in the KDoc; and nothing sits beside the statement the rule reads, so the `catch` stays the plan's code to the character.",
            "when": "s2",
            "ref": "final-implementation.md#415-the-note-that-the-ensureactive-line-must-not-be-reformatted-is-in-the-comment-above-suspendcatching"
          },
          {
            "what": "The `kotlinx.coroutines` imports of `Results.kt`, `FoldFailureTest`, `SuspendCatchingTest` and `ResultHelpersLinkageTest` sit under the group `// 3.2.2 Kotlinx extensions`, after the standard library's; `runTest` sits with the test libraries, under `// 4.3 Testing`.",
            "why": "The repository had no label for these imports, and the plan cites its import grouping without extending it.",
            "when": "s2",
            "ref": "final-implementation.md#1-what-was-built"
          },
          {
            "what": "`SuspendCatchingTest` gained two cases: a cancelled caller receives the value of a block that finishes and is cancelled at its next `yield()`, and a cancelled caller whose block throws a cancellation of its own ends with its own. Every row of the contract table now has its component case.",
            "why": "Quality Review 1 asked for a component test in which a cancelled caller receives the value of a block that finishes.",
            "when": "r2",
            "ref": "aba3d38"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/result/Results.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
          "config/detekt/detekt.yml"
        ],
        "tests": "gating — `ResultsGatingTest` (1 test, which chains it with the helpers); component — `SuspendCatchingTest` (13 tests); integration — `ResultHelpersLinkageTest` (10 of its 29 tests, the cancellation cases among them) and `DetektSuspendFunSwallowedCancellationIntegrationTest`, which accepts the body as it ships; all passing in the last review that ran them (Quality Review 3; the detekt proof in Quality Review 2)",
        "statements": [
          {
            "text": "`suspendCatching` was built in `Results.kt` as a public, non-inline suspend function that returns a `Result`; its KDoc holds the contract table, which renders as one table of six rows in the API reference, and the shared configuration admits its rows past the line-length limit by exempting comment lines from `MaxLineLength`.",
            "state": "amended",
            "ref": "final-implementation.md#43-maxlinelength-leaves-comment-lines-alone",
            "excerpt": {
              "ref": "final-implementation.md#43-maxlinelength-leaves-comment-lines-alone",
              "heading": "4.3 `MaxLineLength` leaves comment lines alone",
              "paragraph": "Departs from: `plan.md` §6.8, The configuration, which gives the whole text of `config/detekt/detekt.yml` and whose `style:` block holds the two guards only. · As built: the `style:` block also holds `MaxLineLength: excludeCommentStatements: true`. It applies wherever the file is read: every library module's detekt tasks, and the sample projects. · Reasoning: four rows of the contract table in `suspendCatching`'s KDoc (plan §6.3) pass 120 characters, and a row of a Markdown table cannot wrap. Exempting comment lines in the configuration was chosen during the build over suppressing the rule on …",
              "hash": "7dca3663c795"
            }
          },
          {
            "text": "The first statement of its `catch` is `if (e is CancellationException) currentCoroutineContext().ensureActive()`, so the caller's own cancellation is thrown; the note that this line must not be reformatted is the second sentence of the line comment above the function, where the plan's risks call for it in the KDoc and in a comment above the line: `detektMain` on `Results.kt` and the nested proof's two fixtures hold the shape.",
            "state": "deviated",
            "ref": "final-implementation.md#415-the-note-that-the-ensureactive-line-must-not-be-reformatted-is-in-the-comment-above-suspendcatching",
            "excerpt": {
              "ref": "final-implementation.md#415-the-note-that-the-ensureactive-line-must-not-be-reformatted-is-in-the-comment-above-suspendcatching",
              "heading": "4.15 The note that the `ensureActive` line must not be reformatted is in the comment above `suspendCatching`",
              "paragraph": "Departs from: `plan.md` §9, \"The accepted shape is textual\": \"KDoc and a comment above the line say it must not be reformatted\"; and `plan.md` §6.3, whose code gives the function a one-line reason above `@Suppress`. · As built: the note is the second sentence of the line comment above the function, which reads, over two lines: \"Catching every Exception is this function's contract. The catch's first statement stays exactly as written: detekt's SuspendFunSwallowedCancellation rule compares its text.\" The accepted and the reported fixture of `DetektSuspendFunSwallowedCancellationIntegrationTest` …",
              "hash": "a0d35995f589"
            }
          },
          {
            "text": "A `CancellationException` thrown while the caller is still active comes back as a failure, as `SuspendCatchingTest` and the cross-module guard pin.",
            "state": "as-planned"
          },
          {
            "text": "Its `catch` takes `Exception` only, so an `Error` propagates.",
            "state": "as-planned"
          },
          {
            "text": "`TooGenericExceptionCaught` is suppressed on the function, under a one-line reason above it.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "inheritance-marker",
      "group": "Code",
      "name": "The inheritance marker",
      "system": "build-and-ci-skeleton",
      "where": "`bottools-core`: `com.spartanlabs.bottools.annotation`",
      "gap": {
        "kind": "missing",
        "summary": "No marker gates implementing an interface. `@ExperimentalBotToolsApi` is an opt-in to change, whose declarations the build leaves out of the ABI dump, and `@SupportedExtension` needs no opt-in at all.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalBotToolsApi.kt:23` — `@RequiresOptIn(level = ERROR)`: an opt-in to change",
          "`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:42` — the marker is the validator's one non-public marker",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt:9` — the Supported Extension marker needs no opt-in"
        ],
        "source": "../research/README.md, The implementation opt-in and the binary surface",
        "link": "../research/README.md#the-implementation-opt-in-and-the-binary-surface"
      },
      "options": [
        {
          "id": "third-marker",
          "name": "A third marker, `ExperimentalForInheritanceBotToolsApi`, shaped as WebTools' is: `@RequiresOptIn(level = ERROR)`, binary retention, `@MustBeDocumented` and an empty `@Target()`, the argument of `@SubclassOptInRequired`",
          "verdict": "accepted",
          "why": "Calling, passing and mocking a gated interface need no opt-in, while implementing, delegating to or extending one does; the validator's markers and the dump stay as they are.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-stability-markers"
        },
        {
          "id": "experimental-marker-as-gate",
          "name": "`ExperimentalBotToolsApi` as the gate on implementing an interface",
          "verdict": "declined",
          "why": "A module-wide opt-in to a seam that may change would silently grant that it may be implemented.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-stability-markers"
        },
        {
          "id": "supported-extension-without-opt-in",
          "name": "The implementable seams as Supported Extensions with no opt-in",
          "verdict": "declined",
          "why": "A Supported Extension cannot take new abstract members in feature releases, which the ports will.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-stability-markers"
        },
        {
          "id": "module-wide-opt-in",
          "name": "A module-wide opt-in to the marker through a compiler option",
          "verdict": "declined",
          "why": "An implementer carries `@OptIn` on its class, so a test fake that forgets it does not compile.",
          "source": "plan.md §4",
          "link": "plan.md#no-module-wide-opt-in-to-the-inheritance-marker"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`ExperimentalForInheritanceBotToolsApi` is a third marker: an error-level `@RequiresOptIn` with an empty `@Target()` and binary retention.",
            "ref": "plan.md#64-the-inheritance-marker",
            "excerpt": {
              "ref": "plan.md#64-the-inheritance-marker",
              "heading": "6.4 The inheritance marker",
              "paragraph": "Stage s3. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt` (new), the declaration of `implementation-opt-in-and-binary-surface.md` §6 with its KDoc:",
              "hash": "c331d6b9ae05"
            }
          },
          {
            "text": "The marker is applied only as the argument of `@SubclassOptInRequired` and of `@OptIn`.",
            "ref": "plan.md#64-the-inheritance-marker",
            "excerpt": {
              "ref": "plan.md#64-the-inheritance-marker",
              "heading": "6.4 The inheritance marker",
              "paragraph": "Stage s3. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt` (new), the declaration of `implementation-opt-in-and-binary-surface.md` §6 with its KDoc:",
              "hash": "c331d6b9ae05"
            }
          },
          {
            "text": "The marker stays out of `nonPublicMarkers`, so gated types stay in the ABI dump.",
            "ref": "plan.md#64-the-inheritance-marker",
            "excerpt": {
              "ref": "plan.md#64-the-inheritance-marker",
              "heading": "6.4 The inheritance marker",
              "paragraph": "Stage s3. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt` (new), the declaration of `implementation-opt-in-and-binary-surface.md` §6 with its KDoc:",
              "hash": "c331d6b9ae05"
            }
          },
          {
            "text": "No interface is gated in this change.",
            "ref": "plan.md#64-the-inheritance-marker",
            "excerpt": {
              "ref": "plan.md#64-the-inheritance-marker",
              "heading": "6.4 The inheritance marker",
              "paragraph": "Stage s3. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt` (new), the declaration of `implementation-opt-in-and-binary-surface.md` §6 with its KDoc:",
              "hash": "c331d6b9ae05"
            }
          }
        ],
        "defense": "A marker of its own separates the right to implement a seam from the opt-in to an Experimental API: calling, passing and mocking a gated type need no opt-in. Kept out of `nonPublicMarkers`, and named so the validator's prefix match on `ExperimentalBotToolsApi` does not catch it, it leaves gated types in the ABI dump; this change gates nothing, and the first ports are gated with #69.",
        "steps": [
          {
            "id": "s3.a",
            "what": "Write `ExperimentalForInheritanceBotToolsApi` beside the two existing markers, leaving the library convention's `nonPublicMarkers` untouched.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt"
            ],
            "check": "`apiCheck` passes with the marker in the dump",
            "link": "plan.md#64-the-inheritance-marker"
          },
          {
            "id": "s3.b",
            "what": "Write its component test, patterned on the Experimental marker's.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt"
            ],
            "check": "`ExperimentalForInheritanceBotToolsApiTest` passes",
            "link": "plan.md#81-component-set-bottools-core"
          }
        ],
        "tests": [
          "component — `ExperimentalForInheritanceBotToolsApiTest`: binary retention, an empty JVM `@Target`, error level and its message in the class file; a test-source interface gated by it has an implementation that compiles only with `@OptIn`, and calling it needs none"
        ],
        "risks": [
          "The validator records nothing of the gate, so a gate could be removed unnoticed until #69 adds the test that reads it from class bytes",
          "Should Kotlin not emit an empty `@Target` value array, the marker's test reads the class file for the absence of every target instead"
        ],
        "source": "plan.md §6.4",
        "link": "plan.md#64-the-inheritance-marker"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
          "bottools-core/api/bottools-core.api",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt"
        ],
        "tests": "gating — `ExperimentalForInheritanceBotToolsApiGatingTest` (1 test); component — `ExperimentalForInheritanceBotToolsApiTest` (8 tests); all passing in Quality Review 3",
        "statements": [
          {
            "text": "`ExperimentalForInheritanceBotToolsApi` was built as an error-level `@RequiresOptIn` with an empty `@Target()`, binary retention and `@MustBeDocumented`; its message is the plan's text, written as three concatenated strings.",
            "state": "amended",
            "ref": "final-implementation.md#46-the-markers-opt-in-message-is-three-strings",
            "excerpt": {
              "ref": "final-implementation.md#46-the-markers-opt-in-message-is-three-strings",
              "heading": "4.6 The marker's opt-in message is three strings",
              "paragraph": "Departs from: `plan.md` §6.4, whose declaration writes the message as two concatenated strings. · As built: `ExperimentalForInheritanceBotToolsApi`'s message is three concatenated strings. The text is the plan's, character for character. · Reasoning: the plan's second string is 128 characters on one line, which `MaxLineLength` reports in code. The component test reads the message from the class file, where it is one constant. · What that part of the plan was based on: the declaration in `implementation-opt-in-and-binary-surface.md` §6.",
              "hash": "bf2b5fd526ba"
            }
          },
          {
            "text": "Its KDoc says it is applied only as the argument of `@SubclassOptInRequired` and of `@OptIn`, and its test gates a test-source interface with it and implements that interface under `@OptIn`.",
            "state": "as-planned"
          },
          {
            "text": "It is not in `nonPublicMarkers`, and the ABI dump holds it.",
            "state": "as-planned"
          },
          {
            "text": "No interface of the library is gated.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The marker's opt-in message is written as three concatenated strings where the plan writes two; the text is the plan's, character for character.",
            "why": "The plan's second string is 128 characters on one line, which `MaxLineLength` reports in code; the class file holds the message as one constant.",
            "when": "s3",
            "ref": "final-implementation.md#46-the-markers-opt-in-message-is-three-strings"
          },
          {
            "what": "A gating test, `ExperimentalForInheritanceBotToolsApiGatingTest`, gates a private interface with the marker and implements it under an opt-in: the file compiles only if the marker serves as the gate's argument.",
            "why": "Quality Review 1 asked for decisions on the test sets the plan left open; the plan's remediation gives the marker its gating test.",
            "when": "r4",
            "ref": "29718b2"
          }
        ]
      }
    },
    {
      "id": "coroutines-test-entry",
      "group": "Build",
      "name": "The coroutines test library",
      "system": "build-and-ci-skeleton",
      "where": "`gradle/libs.versions.toml`; the test dependencies of `bottools-core` and `bottools-data-sqlite`",
      "gap": {
        "kind": "missing",
        "summary": "The build has no coroutine test library. The version catalog's coroutines entry has no test artifact beside it, and neither module that will test `suspendCatching` declares one.",
        "evidence": [
          "`gradle/libs.versions.toml:10` — the coroutines entry, with no test artifact beside it",
          "`bottools-core/build.gradle.kts:8` — core declares `kotlinx-coroutines-core` and no test library",
          "`../architecture.md:261` — `kotlinx-coroutines-test` arrives with the tests of `suspendCatching` and the cross-module guard"
        ],
        "source": "../architecture.md §2.1",
        "link": "../architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "catalog-entry-with-first-use",
          "name": "`kotlinx-coroutines-test` in the catalog on the coroutines version, a `testImplementation` of `bottools-core` and `bottools-data-sqlite`, declared with the first tests that need it",
          "verdict": "accepted",
          "source": "../architecture.md §5.4",
          "link": "../architecture.md#54-third-party-libraries"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`kotlinx-coroutines-test` joins the catalog's `[libraries]` on the `kotlinx-coroutines` version.",
            "ref": "plan.md#65-the-coroutines-test-library",
            "excerpt": {
              "ref": "plan.md#65-the-coroutines-test-library",
              "heading": "6.5 The coroutines test library",
              "paragraph": "Stage s2 (core) and s5 (`bottools-data-sqlite`).",
              "hash": "9fe4ed99d953"
            }
          },
          {
            "text": "`bottools-core` and `bottools-data-sqlite` take it as `testImplementation`.",
            "ref": "plan.md#65-the-coroutines-test-library",
            "excerpt": {
              "ref": "plan.md#65-the-coroutines-test-library",
              "heading": "6.5 The coroutines test library",
              "paragraph": "Stage s2 (core) and s5 (`bottools-data-sqlite`).",
              "hash": "9fe4ed99d953"
            }
          }
        ],
        "defense": "One catalog entry on the existing coroutines version gives both modules that test `suspendCatching` the test dispatcher, and `[versions]` stays as its gating test pins it. No published runtime classpath changes, so the Java-floor and logging-backend checks are unaffected.",
        "steps": [
          {
            "id": "s2.a",
            "what": "Add `kotlinx-coroutines-test` to the catalog's `[libraries]` on the `kotlinx-coroutines` version, and to `bottools-core`'s test dependencies.",
            "files": [
              "gradle/libs.versions.toml",
              "bottools-core/build.gradle.kts"
            ],
            "check": "`RootScriptsAgreementGatingTest` still passes, `[versions]` unchanged",
            "link": "plan.md#65-the-coroutines-test-library"
          },
          {
            "id": "s5.a",
            "what": "Add the same test dependency to `bottools-data-sqlite`.",
            "files": [
              "bottools-data-sqlite/build.gradle.kts"
            ],
            "check": "`./gradlew :bottools-data-sqlite:check` passes",
            "link": "plan.md#65-the-coroutines-test-library"
          }
        ],
        "tests": [
          "gating — `RootScriptsAgreementGatingTest`: the catalog's `[versions]` still match its pinned list"
        ],
        "risks": [],
        "source": "plan.md §6.5",
        "link": "plan.md#65-the-coroutines-test-library"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "gradle/libs.versions.toml",
          "bottools-core/build.gradle.kts",
          "bottools-data-sqlite/build.gradle.kts"
        ],
        "statements": [
          {
            "text": "`kotlinx-coroutines-test` joined the catalog's `[libraries]` on the `kotlinx-coroutines` version; `[versions]` is unchanged.",
            "state": "as-planned"
          },
          {
            "text": "`bottools-core` and `bottools-data-sqlite` take it as `testImplementation`, and `SuspendCatchingTest` and `ResultHelpersLinkageTest` run on it.",
            "state": "as-planned"
          }
        ],
        "tests": "none of its own: `SuspendCatchingTest` and `ResultHelpersLinkageTest` run on it, passing in the verification (s9)"
      }
    },
    {
      "id": "cross-module-guard",
      "group": "Tests",
      "name": "The cross-module guard",
      "system": "failure-and-result",
      "where": "`bottools-data-sqlite` integration set: `com.spartanlabs.testing.integration.bottools.linkage`",
      "gap": {
        "kind": "risk",
        "summary": "A defect that only shows when a public `inline` helper is called from another module cannot be seen by a test inside core. KT-92303 is such a defect, open with no fix version, and `bottools-data-sqlite`, the module that would call the helpers, has no test source.",
        "evidence": [
          "`bottools-data-sqlite/build.gradle.kts:6` — the module depends on core and holds no code or tests",
          "`../research/README.md:535` — KT-92303 hands a caller a boxed `Result` from a `suspend inline` function in another module",
          "`../research/README.md:541` — a test in one module cannot see the defect"
        ],
        "source": "../research/README.md, Failures and the Result helpers",
        "link": "../research/README.md#failures-and-the-result-helpers"
      },
      "options": [
        {
          "id": "second-module-test",
          "name": "A test in a second module, `bottools-data-sqlite`'s first test source, calling each helper and `suspendCatching` with lambdas that really suspend, run on every change of Kotlin version",
          "verdict": "accepted",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "core-only-tests",
          "name": "The helpers tested inside core alone",
          "verdict": "declined",
          "why": "A test inside core cannot see a cross-module defect.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "kt-92303-control",
          "name": "The KT-92303 control case in the cross-module test",
          "verdict": "declined",
          "why": "It needs a `suspend inline` function that returns `Result` in core's main code, which the library publishes none of; the control stays recorded in the research.",
          "source": "plan.md §6.6",
          "link": "plan.md#66-the-cross-module-guard"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An integration-set test in `bottools-data-sqlite` calls each helper and `suspendCatching` with lambdas that really suspend.",
            "ref": "plan.md#66-the-cross-module-guard",
            "excerpt": {
              "ref": "plan.md#66-the-cross-module-guard",
              "heading": "6.6 The cross-module guard",
              "paragraph": "Stage s5. `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt` (new; integration set; package `com.spartanlabs.testing.integration.bottools.linkage`, the package of `JdaKtxLinkageTest`). A test inside core cannot see a cross-module defect, because the inlined helper bodies are compiled into a caller in another module; this is the first test source of `bottools-data-sqlite`.",
              "hash": "e71375673dc1"
            }
          },
          {
            "text": "Every case runs on `runBlocking(Dispatchers.Default)` and on `runTest`.",
            "ref": "plan.md#66-the-cross-module-guard",
            "excerpt": {
              "ref": "plan.md#66-the-cross-module-guard",
              "heading": "6.6 The cross-module guard",
              "paragraph": "Stage s5. `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt` (new; integration set; package `com.spartanlabs.testing.integration.bottools.linkage`, the package of `JdaKtxLinkageTest`). A test inside core cannot see a cross-module defect, because the inlined helper bodies are compiled into a caller in another module; this is the first test source of `bottools-data-sqlite`.",
              "hash": "e71375673dc1"
            }
          },
          {
            "text": "The cancellation cases of `suspendCatching`'s contract are pinned across modules.",
            "ref": "plan.md#66-the-cross-module-guard",
            "excerpt": {
              "ref": "plan.md#66-the-cross-module-guard",
              "heading": "6.6 The cross-module guard",
              "paragraph": "Stage s5. `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt` (new; integration set; package `com.spartanlabs.testing.integration.bottools.linkage`, the package of `JdaKtxLinkageTest`). A test inside core cannot see a cross-module defect, because the inlined helper bodies are compiled into a caller in another module; this is the first test source of `bottools-data-sqlite`.",
              "hash": "e71375673dc1"
            }
          }
        ],
        "defense": "Inlined helper bodies are compiled into the caller, so only a test in a second module can see a cross-module defect such as KT-92303. `bottools-data-sqlite` already depends on core and holds no code, and the test runs again on every change of Kotlin version.",
        "steps": [
          {
            "id": "s5.b",
            "what": "Write the linkage test, the module's first test source, calling each helper and `suspendCatching` after a real suspension on both contexts, with no `try`/`catch`.",
            "files": [
              "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt"
            ],
            "check": "`./gradlew :bottools-data-sqlite:check` passes",
            "link": "plan.md#66-the-cross-module-guard"
          }
        ],
        "tests": [
          "integration — `ResultHelpersLinkageTest`: every case of `flatMap`, `recoverFailure`, `foldFailure` and `suspendCatching`, checked by equality, `getOrThrow()` and `.map {}` after a real suspension, on `runBlocking(Dispatchers.Default)` and on `runTest`"
        ],
        "risks": [
          "A library built on one Kotlin version and called from a module built on another may behave otherwise than the same-version probes did; the guard fails on that move, and the helper concerned becomes non-inline before `1.0.0`"
        ],
        "source": "plan.md §6.6",
        "link": "plan.md#66-the-cross-module-guard"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt",
          "config/detekt/detekt.yml"
        ],
        "tests": "integration — `ResultHelpersLinkageTest` (29 tests), passing in Quality Review 3 and in six further forced runs of the module's tests",
        "changes": [
          {
            "what": "The shared detekt configuration exempts test sources from `InjectDispatcher` (`excludes: ['**/src/test/**']` under `coroutines:`), with a one-line comment saying a test may name the real dispatcher it runs on.",
            "why": "The test runs every case on `Dispatchers.Default`, as planned, and `InjectDispatcher` reports a dispatcher named directly, which would fail the module's checks.",
            "when": "s5",
            "ref": "final-implementation.md#44-injectdispatcher-leaves-test-sources-alone"
          },
          {
            "what": "`ResultHelpersLinkageTest` gained one case in its `foldFailure` region, on both contexts: a timeout captured by `suspendCatching` and folded with a lambda that suspends is thrown as an `IllegalStateException` that is not a cancellation, and the calling coroutine is still active.",
            "why": "It checks the wrap of a captured cancellation in `foldFailure` across modules.",
            "when": "r3",
            "ref": "c8d6b3e"
          },
          {
            "what": "The two cancelled-caller cases of `ResultHelpersLinkageTest` no longer depend on real elapsed time.",
            "why": "Quality Review 2 asked for them to be made independent of timing.",
            "when": "Quality Review 2",
            "ref": "d06c636"
          }
        ],
        "statements": [
          {
            "text": "`ResultHelpersLinkageTest`, the first test source of `bottools-data-sqlite`, in its integration set, calls `flatMap`, `recoverFailure`, `foldFailure` and `suspendCatching` with lambdas that really suspend, in 29 tests, and holds no `try`/`catch`.",
            "state": "as-planned"
          },
          {
            "text": "Every case runs on `runBlocking(Dispatchers.Default)` and on `runTest`; the shared configuration exempts test sources from `InjectDispatcher`, so a test may name the dispatcher it runs on.",
            "state": "amended",
            "ref": "final-implementation.md#44-injectdispatcher-leaves-test-sources-alone",
            "excerpt": {
              "ref": "final-implementation.md#44-injectdispatcher-leaves-test-sources-alone",
              "heading": "4.4 `InjectDispatcher` leaves test sources alone",
              "paragraph": "Departs from: `plan.md` §6.8, The configuration, where the `coroutines:` block \"stays contiguous and unchanged\". · As built: the `coroutines:` block gains `InjectDispatcher: excludes: ['/src/test/']` after the `SuspendFunSwallowedCancellation` entry. The lines of that entry are unchanged, and the gating test that matches them passes. · Reasoning: the cross-module test runs each case on `runBlocking(Dispatchers.Default)`, as plan §6.6 requires, and detekt's default `InjectDispatcher` reports a dispatcher named in code. Exempting test sources in the configuration was chosen during the build …",
              "hash": "c22cfe465acf"
            }
          },
          {
            "text": "The six cancellation cases of `suspendCatching`'s contract are among its tests, pinned from another module on both contexts.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "detekt-fixture",
      "group": "Tests",
      "name": "The detekt fixture of the shipped shape",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic` integration set: `DetektSuspendFunSwallowedCancellationIntegrationTest`",
      "gap": {
        "kind": "risk",
        "summary": "A detekt bump is not tested against the shape the library ships. The convention's detekt test holds only the rethrow-first shape as compliant, and `suspendCatching`'s `ensureActive`-first body is a different shape.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt:234` — the rule's own compliant shape, rethrown at once",
          "`../architecture.md:907` — the fixture is in scope now, with the unit that adds `suspendCatching`"
        ],
        "source": "../architecture.md §7.2",
        "link": "../architecture.md#72-failure-model-and-result-helpers"
      },
      "options": [
        {
          "id": "ensure-active-fixture",
          "name": "The `ensureActive`-first shape as an accepted fixture and a broken variant as a reported one, in the convention's detekt integration test",
          "verdict": "accepted",
          "why": "A real detekt 2.0.0-alpha.6 run reports no finding for the body and one for each broken variant.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "rule-off-every-active",
          "name": "A rule-off configuration that turns every `active: true` to `false`",
          "verdict": "declined",
          "why": "It would switch the two source guards off as well; only the swallowed-cancellation rule's two lines are replaced, and the result is checked to differ from the file.",
          "source": "plan.md §6.7",
          "link": "plan.md#67-the-detekt-fixture-of-the-shipped-shape"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The detekt convention's integration test accepts `suspendCatching` exactly as it ships.",
            "ref": "plan.md#67-the-detekt-fixture-of-the-shipped-shape",
            "excerpt": {
              "ref": "plan.md#67-the-detekt-fixture-of-the-shipped-shape",
              "heading": "6.7 The detekt fixture of the shipped shape",
              "paragraph": "Stage s7. `DetektSuspendFunSwallowedCancellationIntegrationTest.kt` (build-logic, integration set; extended, no new nested build):",
              "hash": "6d2f55e94652"
            }
          },
          {
            "text": "The braces variant of its `ensureActive` statement is reported.",
            "ref": "plan.md#67-the-detekt-fixture-of-the-shipped-shape",
            "excerpt": {
              "ref": "plan.md#67-the-detekt-fixture-of-the-shipped-shape",
              "heading": "6.7 The detekt fixture of the shipped shape",
              "paragraph": "Stage s7. `DetektSuspendFunSwallowedCancellationIntegrationTest.kt` (build-logic, integration set; extended, no new nested build):",
              "hash": "6d2f55e94652"
            }
          },
          {
            "text": "The test's rule-off configuration is the repository's with only the swallowed-cancellation rule switched off.",
            "ref": "plan.md#67-the-detekt-fixture-of-the-shipped-shape",
            "excerpt": {
              "ref": "plan.md#67-the-detekt-fixture-of-the-shipped-shape",
              "heading": "6.7 The detekt fixture of the shipped shape",
              "paragraph": "Stage s7. `DetektSuspendFunSwallowedCancellationIntegrationTest.kt` (build-logic, integration set; extended, no new nested build):",
              "hash": "6d2f55e94652"
            }
          }
        ],
        "defense": "The rule compares text, so the one proof that it accepts the body `suspendCatching` ships is a real detekt run over that body. Pinning the accepted shape and its braces variant in the convention's test makes every detekt bump re-check the library's own code.",
        "steps": [
          {
            "id": "s7.a",
            "what": "Extend the convention's swallowed-cancellation test with the shipped body as an accepted fixture and its braces variant as a reported one, and derive its rule-off configuration from the repository's file.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt"
            ],
            "check": "the class passes in `./gradlew -p build-logic integrationTest`",
            "link": "plan.md#67-the-detekt-fixture-of-the-shipped-shape"
          }
        ],
        "tests": [
          "integration — `DetektSuspendFunSwallowedCancellationIntegrationTest`: the shipped `ensureActive`-first body is accepted; the braces variant is reported; the rule-off configuration passes without the finding; the existing cases hold on the repository's configuration"
        ],
        "risks": [
          "detekt 2.0.0-alpha.6 is a pre-release: a bump re-runs this class against the shape the library ships"
        ],
        "source": "plan.md §6.7",
        "link": "plan.md#67-the-detekt-fixture-of-the-shipped-shape"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt"
        ],
        "tests": "integration — `DetektSuspendFunSwallowedCancellationIntegrationTest` (10 tests, 2 of them new), passing in the verification (s9)",
        "statements": [
          {
            "text": "`DetektSuspendFunSwallowedCancellationIntegrationTest`'s compliant project gained `Catching.kt`, `suspendCatching` as it ships made `internal`, which passes `check` with no finding of the rule.",
            "state": "as-planned"
          },
          {
            "text": "Its seeded project gained `BracesCatching.kt`, the same body with braces around its `ensureActive` call, which fails `detektMain`, the rule naming the file.",
            "state": "as-planned"
          },
          {
            "text": "The rule-off configuration is derived from `SampleProject.DETEKT_CONFIG`, the repository's own, by switching only the swallowed-cancellation rule off.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "source-guards",
      "group": "Tests",
      "name": "The two source guards",
      "system": "build-and-ci-skeleton",
      "where": "`config/detekt/detekt.yml`, or tests over core's sources",
      "gap": {
        "kind": "risk",
        "summary": "Nothing keeps `mapCatching` and `recoverCatching` out of library code, or the `java.time` types that share a name with a `kotlin.time` one out of core's imports. The detekt configuration holds one override only.",
        "evidence": [
          "`config/detekt/detekt.yml:4` — the one override, `SuspendFunSwallowedCancellation`",
          "`../research/README.md:543` — `mapCatching` and `recoverCatching` are not used with suspending lambdas",
          "`../research/README.md:811` — a guard keeps the clashing `java.time` names out of core's imports",
          "`research/README.md:39` — both rules ship in detekt 2.0.0-alpha.6's default configuration, inactive and with no default `excludes`",
          "`research/README.md:111` — detekt 2.0.0-alpha.6, the version the build pins, carries both guards, so neither needs a test over the sources",
          "`research/README.md:130` — `ForbiddenMethodCall` needs type resolution: the type-resolving tasks run it, and the plain `detekt` task drops it without an error",
          "`research/README.md:137` — neither guard sees a name written in full in code, a typealias declared elsewhere or a `@Suppress`; a star import fails through `WildcardImport` instead"
        ],
        "source": "../architecture.md §7.11; research/README.md, Summary",
        "link": "../architecture.md#711-build-changes"
      },
      "options": [
        {
          "id": "detekt-forbidden-rules",
          "name": "detekt's `ForbiddenImport` and `ForbiddenMethodCall` in the build's detekt configuration",
          "verdict": "accepted",
          "source": "../architecture.md §3",
          "link": "../architecture.md#3-assumptions"
        },
        {
          "id": "tests-over-sources",
          "name": "Tests over the sources",
          "verdict": "deferred",
          "why": "The fallback the design names should detekt 2.0.0-alpha.6 not offer the two rules; settled once the plan has checked them.",
          "source": "../architecture.md §3",
          "link": "../architecture.md#3-assumptions"
        },
        {
          "id": "signature-form-entries",
          "name": "The call ban's entries in signature form, naming the function types",
          "verdict": "declined",
          "why": "It spells function types, which detekt 2.0.0-alpha.7 changes, and adds no precision; it stays the fallback should the plain names not match.",
          "source": "plan.md §6.8",
          "link": "plan.md#the-configuration"
        },
        {
          "id": "java-time-package-entry",
          "name": "A `java.time` or `java.time.*` entry in the import guard",
          "verdict": "declined",
          "why": "It would also ban `OffsetDateTime`, `LocalTime` and `ZoneId`; a star import is failed by detekt's default `WildcardImport` instead.",
          "source": "plan.md §6.8",
          "link": "plan.md#the-configuration"
        },
        {
          "id": "sample-reads-root-file",
          "name": "The sample projects reading the repository's file instead of holding a copy",
          "verdict": "declined",
          "why": "build-logic's integration set starts nested builds without `bottools.root.dir`, so only the gating set can read the root file; a gating test keeps the literal copy equal to it.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-how-the-guards-are-wired-and-proved"
        },
        {
          "id": "one-proof-class",
          "name": "One nested-build class proving both guards",
          "verdict": "declined",
          "why": "One class per rule keeps each to one rule id, one sample project and one set of assertions, so a failing proof names its guard; the cost is the build, not the class.",
          "source": "plan.md §6.8",
          "link": "plan.md#the-proofs"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "detekt's `ForbiddenMethodCall` bans `kotlin.mapCatching` and `kotlin.recoverCatching` in every source set of every library module.",
            "ref": "plan.md#the-configuration",
            "excerpt": {
              "ref": "plan.md#the-configuration",
              "heading": "The configuration",
              "paragraph": "`config/detekt/detekt.yml`, rewritten as follows. The `coroutines:` block stays contiguous and unchanged; the `style:` block follows it. The text contains no `$` and no `\"\"\"`, so `SampleProject` can hold it as a raw string.",
              "hash": "f6b0832e51f7"
            }
          },
          {
            "text": "detekt's `ForbiddenImport` bans importing `java.time.Instant`, `java.time.Clock` and `java.time.Duration` in `bottools-core`'s sources.",
            "ref": "plan.md#the-configuration",
            "excerpt": {
              "ref": "plan.md#the-configuration",
              "heading": "The configuration",
              "paragraph": "`config/detekt/detekt.yml`, rewritten as follows. The `coroutines:` block stays contiguous and unchanged; the `style:` block follows it. The text contains no `$` and no `\"\"\"`, so `SampleProject` can hold it as a raw string.",
              "hash": "f6b0832e51f7"
            }
          },
          {
            "text": "The sample projects write the repository's own detekt configuration.",
            "ref": "plan.md#the-sample-projects-copy",
            "excerpt": {
              "ref": "plan.md#the-sample-projects-copy",
              "heading": "The sample projects' copy",
              "paragraph": "`SampleProject.kt` (`build-logic/src/test/.../support/bottools/buildlogic/`):",
              "hash": "9799c8373afd"
            }
          },
          {
            "text": "A gating test fails when the configuration and its copy differ or when either guard is missing.",
            "ref": "plan.md#the-gating-tests",
            "excerpt": {
              "ref": "plan.md#the-gating-tests",
              "heading": "The gating tests",
              "paragraph": "`RootScriptsAgreementGatingTest.kt` (gating set; extended; its class KDoc gains \"the detekt configuration holds the two source guards, and the sample projects write it unchanged\"):",
              "hash": "c93b6a687717"
            }
          },
          {
            "text": "Nested builds prove each guard on seeded sources.",
            "ref": "plan.md#the-proofs",
            "excerpt": {
              "ref": "plan.md#the-proofs",
              "heading": "The proofs",
              "paragraph": "Stage s7. Two new classes in `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/`, one per rule, beside `DetektSuspendFunSwallowedCancellationIntegrationTest`. One class per rule keeps each class to one rule id, one sample project and one set of assertions, as the existing class does, so a failing proof names its guard; the cost of a nested build is the build, not the class, and each class runs exactly one new sample project. The two small private helpers (`workspace`, `appendedTo`) are repeated in each, as the support classes are not worth a new shared file …",
              "hash": "a97ae16bc77e"
            }
          }
        ],
        "defense": "detekt 2.0.0-alpha.6, the version the build pins, carries both rules, so the guards need no test over the sources, the fallback the design held open. The call ban reads every source set of every library module, the import guard only `bottools-core`'s, and the sample projects write the repository's own file, so each nested proof proves the file the build reads.",
        "steps": [
          {
            "id": "s6.a",
            "what": "Rewrite the header of `config/detekt/detekt.yml` and add the `style:` block with `ForbiddenMethodCall` and `ForbiddenImport`, the `coroutines:` block unchanged.",
            "files": [
              "config/detekt/detekt.yml"
            ],
            "check": "`./gradlew detekt detektMain detektTest --continue` passes over every library module",
            "link": "plan.md#the-configuration"
          },
          {
            "id": "s6.b",
            "what": "Make `SampleProject.DETEKT_CONFIG` the repository's file, verbatim and `internal`.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt"
            ],
            "check": "the gating equality holds",
            "link": "plan.md#the-sample-projects-copy"
          },
          {
            "id": "s6.c",
            "what": "Extend `RootScriptsAgreementGatingTest` with the four tests that pin both guards, the guard's folder and the copy.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest` passes",
            "link": "plan.md#the-gating-tests"
          },
          {
            "id": "s7.b",
            "what": "Write the nested-build proof of the call ban, seeding both functions in main and test sources beside an allowed control.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt"
            ],
            "check": "the class passes: `detektMain` and `detektTest` fail on the seeds, the plain `detekt` passes",
            "link": "plan.md#the-proofs"
          },
          {
            "id": "s7.c",
            "what": "Write the nested-build proof of the import guard, seeding the banned imports in a module named `bottools-core` and in a sibling.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt"
            ],
            "check": "the class passes: `bottools-core`'s detekt tasks fail on the seeds, the sibling's pass",
            "link": "plan.md#the-proofs"
          }
        ],
        "tests": [
          "gating — `RootScriptsAgreementGatingTest`: the configuration holds the call ban and the import guard with their exact entries and no `excludes`, the guard's folder exists, and the sample projects write the file unchanged",
          "integration — `DetektForbiddenMethodCallIntegrationTest`: `mapCatching` and `recoverCatching` fail `detektMain` and `detektTest`, the reason names `suspendCatching`, the plain `detekt` and the control pass",
          "integration — `DetektForbiddenImportIntegrationTest`: three imports and an aliased one fail in `bottools-core`, in main and test; an allowed `java.time` import and a sibling module pass; a star import fails through `WildcardImport`"
        ],
        "risks": [
          "Neither guard sees a name written in full in code, a typealias declared elsewhere, a `@Suppress` or an unbound reference such as `Result<Int>::mapCatching`, which carries no cancellation risk",
          "The import guard rests on a folder name: renaming `bottools-core` or setting a detekt base path would switch it off, which the gating test and the nested proof notice",
          "The sample projects' copy is a literal kept equal to the file by a gating test alone; #65 edits the same file, and whichever lands second makes the two equal again",
          "Should the plain-name entries not match under detekt's resolution of the Kotlin 2.5 standard library, the seeded builds show no finding and the entries take the signature form"
        ],
        "source": "plan.md §6.8",
        "link": "plan.md#68-the-two-source-guards"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "config/detekt/detekt.yml",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt"
        ],
        "tests": "gating — `RootScriptsAgreementGatingTest` (14 tests, 6 of them new); integration — `DetektForbiddenMethodCallIntegrationTest`, `DetektForbiddenImportIntegrationTest` and `DetektLoosenedRulesIntegrationTest` (7 tests each), new; all passing in Quality Review 2",
        "changes": [
          {
            "what": "The rewritten configuration keeps the two loosenings earlier stages made, `MaxLineLength`'s `excludeCommentStatements: true` (s2) and `InjectDispatcher`'s test-source `excludes` (s5), and its header comment gains two lines naming them; the sample projects' copy holds them too.",
            "why": "The plan's text for the file predates both loosenings, and the copy must equal the file.",
            "when": "s6",
            "ref": "final-implementation.md#45-the-configurations-header-names-the-two-loosened-rules-and-the-sample-projects-copy-follows-the-file"
          },
          {
            "what": "The gating test of the import guard is named `the detekt configuration holds the java time import guard`, with no dot.",
            "why": "A dot is not allowed in a backticked function name on the JVM, so the plan's name does not compile.",
            "when": "s6",
            "ref": "final-implementation.md#49-the-gating-test-of-the-import-guard-has-no-dot-in-its-name"
          },
          {
            "what": "The two new proofs read only detekt's finding lines, the output lines that start with `e: `, for every assertion about a finding, where the plan's assertions read every output line.",
            "why": "The detekt debug output the plan turns on names every input file and names `ForbiddenMethodCall` in its notice on type resolution, so an assertion that no line names them fails on a project with no such finding.",
            "when": "s7",
            "ref": "final-implementation.md#410-the-two-new-proofs-read-detekts-finding-lines-only"
          },
          {
            "what": "The two new proofs build their seeded files from a list, each file's text from one function, and name every seeded function after its file; the files, their paths, their calls or imports and the two hand-written controls are the plan's.",
            "why": "The seeded files differ only by name and by the call or import they hold, and two functions of one name in one package do not compile.",
            "when": "s7",
            "ref": "final-implementation.md#411-the-seeded-files-of-the-two-new-proofs-are-generated-from-a-list"
          },
          {
            "what": "The two loosened default rules are pinned and proved: two gating cases of `RootScriptsAgreementGatingTest` assert the whole of `MaxLineLength`'s and of `InjectDispatcher`'s entry, and `DetektLoosenedRulesIntegrationTest` shows a dispatcher named in main sources reported and one in test sources not, and an over-long code line reported and over-long comment lines not.",
            "why": "Quality Review 1 asked for the two loosened rules to be pinned; the plan's remediation pins and proves them. The configuration itself is as stage s6 left it.",
            "when": "r5",
            "ref": "d327985"
          }
        ],
        "statements": [
          {
            "text": "`ForbiddenMethodCall` bans `kotlin.mapCatching` and `kotlin.recoverCatching`, each with a reason naming `suspendCatching` and with no `includes` or `excludes`, so it reads every source set of every library module.",
            "state": "as-planned"
          },
          {
            "text": "`ForbiddenImport` bans importing `java.time.Instant`, `java.time.Clock` and `java.time.Duration` under `includes: ['**/bottools-core/**']`.",
            "state": "as-planned"
          },
          {
            "text": "`SampleProject.DETEKT_CONFIG` is `internal` and holds the file as it now stands, whose header also names the two default rules the file loosens, `InjectDispatcher` and `MaxLineLength`.",
            "state": "amended",
            "ref": "final-implementation.md#45-the-configurations-header-names-the-two-loosened-rules-and-the-sample-projects-copy-follows-the-file",
            "excerpt": {
              "ref": "final-implementation.md#45-the-configurations-header-names-the-two-loosened-rules-and-the-sample-projects-copy-follows-the-file",
              "heading": "4.5 The configuration's header names the two loosened rules, and the sample projects' copy follows the file",
              "paragraph": "Departs from: `plan.md` §6.8, The configuration, which gives a six-line header, and The sample projects' copy, where `SampleProject.DETEKT_CONFIG` holds \"the file above verbatim\". · As built: the header gains three lines: \"Two default rules are loosened:\", and one line for each of `InjectDispatcher` and `MaxLineLength` with its reason. `SampleProject.DETEKT_CONFIG` holds the file as it stands, with those lines and the two entries of §4.3 and §4.4. · Reasoning: the header says what the file overrides, so it names every override; and the copy is the file, which the gating test `the sample …",
              "hash": "4d9788eeb1b8"
            }
          },
          {
            "text": "`RootScriptsAgreementGatingTest` gained four tests: the call ban, the import guard, its folder as a feature module, and the copy equal to the file; the import guard's test is named `the detekt configuration holds the java time import guard`, with no dot.",
            "state": "amended",
            "ref": "final-implementation.md#49-the-gating-test-of-the-import-guard-has-no-dot-in-its-name",
            "excerpt": {
              "ref": "final-implementation.md#49-the-gating-test-of-the-import-guard-has-no-dot-in-its-name",
              "heading": "4.9 The gating test of the import guard has no dot in its name",
              "paragraph": "Departs from: `plan.md` §6.8, The gating tests, which names the test `the detekt configuration holds the java.time import guard`. · As built: the test is `the detekt configuration holds the java time import guard`. · Reasoning: a dot is not allowed in a backticked function name on the JVM, so the plan's name does not compile. · What that part of the plan was based on: nothing outside the plan; the name is the plan's own.",
              "hash": "3d1089f9d481"
            }
          },
          {
            "text": "`DetektForbiddenMethodCallIntegrationTest` and `DetektForbiddenImportIntegrationTest` prove each guard on seeded sources, reading detekt's finding lines alone, and build their seeded files from a list, each function named after its file.",
            "state": "amended",
            "ref": "final-implementation.md#410-the-two-new-proofs-read-detekts-finding-lines-only",
            "excerpt": {
              "ref": "final-implementation.md#410-the-two-new-proofs-read-detekts-finding-lines-only",
              "heading": "4.10 The two new proofs read detekt's finding lines only",
              "paragraph": "Departs from: `plan.md` §6.8, The proofs, whose assertions say \"no line names `ForbiddenMethodCall`\", \"no line names `AllowedCalls.kt`\" and \"no line names `SiblingImports.kt`\", and which ask for \"a console line\" or \"a line\" for each finding. · As built: in `DetektForbiddenMethodCallIntegrationTest` and `DetektForbiddenImportIntegrationTest`, a private `findings()` helper keeps the output lines that start with `e: `, and every assertion about a finding, present or absent, reads those lines. The assertions on task outcomes and on the compiler-errors line read what they read in the plan. · …",
              "hash": "95688cedb6d2"
            }
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "`README.md` and `CHANGELOG.md`",
      "system": "failure-and-result",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README and the changelog describe `bottools-core` as the two stability markers. Neither names a failure base, a `Result` helper or the inheritance marker.",
        "evidence": [
          "`README.md:20` — today `bottools-core` holds the two stability markers",
          "`CHANGELOG.md:15` — the unreleased additions name the two markers only"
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
            "text": "`README.md` names the three markers and the failure model that `bottools-core` holds.",
            "ref": "plan.md#69-readme-and-changelog",
            "excerpt": {
              "ref": "plan.md#69-readme-and-changelog",
              "heading": "6.9 README and CHANGELOG",
              "paragraph": "Stage s8; R-135 requires the README and CHANGELOG to move with the change, and `CONTRIBUTING.md` carries the rules the guards enforce.",
              "hash": "a10c0e2410a7"
            }
          },
          {
            "text": "`CHANGELOG.md` records the change under `[Unreleased]`, `Added`.",
            "ref": "plan.md#69-readme-and-changelog",
            "excerpt": {
              "ref": "plan.md#69-readme-and-changelog",
              "heading": "6.9 README and CHANGELOG",
              "paragraph": "Stage s8; R-135 requires the README and CHANGELOG to move with the change, and `CONTRIBUTING.md` carries the rules the guards enforce.",
              "hash": "a10c0e2410a7"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains the two coding rules the guards enforce.",
            "ref": "plan.md#69-readme-and-changelog",
            "excerpt": {
              "ref": "plan.md#69-readme-and-changelog",
              "heading": "6.9 README and CHANGELOG",
              "paragraph": "Stage s8; R-135 requires the README and CHANGELOG to move with the change, and `CONTRIBUTING.md` carries the rules the guards enforce.",
              "hash": "a10c0e2410a7"
            }
          }
        ],
        "defense": "The README, the changelog and the contributing guide move with the change: they describe what `bottools-core` holds and the two coding rules the guards enforce.",
        "steps": [
          {
            "id": "s8.a",
            "what": "Rewrite the README's lines on `bottools-core` to name the three markers and the failure model.",
            "files": [
              "README.md"
            ],
            "check": "the README names every new public declaration",
            "link": "plan.md#69-readme-and-changelog"
          },
          {
            "id": "s8.b",
            "what": "Add one entry under `[Unreleased]`, `Added`, in the file's style.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the entry names the API, the catalog entry, the cross-module test and the two guards",
            "link": "plan.md#69-readme-and-changelog"
          },
          {
            "id": "s8.c",
            "what": "Bring the markers bullet and the module table up to date, and add the two coding rules.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the coding rules name both guards and the configuration that holds them",
            "link": "plan.md#69-readme-and-changelog"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §6.9",
        "link": "plan.md#69-readme-and-changelog"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The README's lines on `bottools-core` were rewritten: it holds the three stability markers, `@SupportedExtension`, `@ExperimentalBotToolsApi` and `ExperimentalForInheritanceBotToolsApi`, and the failure model, `BotToolsException`, `ValueFormatException`, `foldFailure`, `flatMap`, `recoverFailure` and `suspendCatching`.",
            "state": "as-planned"
          },
          {
            "text": "One entry was added under `[Unreleased]`, `Added`, naming the failure base and the parse failure, the three `Result` helpers, `suspendCatching`, the inheritance marker, the `kotlinx-coroutines-test` catalog entry, the cross-module test and the two detekt guards; it ends with a sentence on the two default rules the detekt configuration loosens, `InjectDispatcher` for test sources and `MaxLineLength` for comment lines.",
            "state": "amended",
            "ref": "final-implementation.md#414-the-documents-name-the-two-default-rules-the-detekt-configuration-loosens",
            "excerpt": {
              "ref": "final-implementation.md#414-the-documents-name-the-two-default-rules-the-detekt-configuration-loosens",
              "heading": "4.14 The documents name the two default rules the detekt configuration loosens",
              "paragraph": "Departs from: `plan.md` §6.9, whose `CHANGELOG.md` entry and `CONTRIBUTING.md` rules name the call ban and the import ban only, and whose \"Coding rules\" list gains two rules. · As built: the `CHANGELOG.md` entry ends with a sentence on the two default rules the configuration loosens (`InjectDispatcher` for test sources, `MaxLineLength` for comment lines). The \"Coding rules\" list of `CONTRIBUTING.md` gains the plan's two rules, each with the detekt rule that enforces it, and a third item on what `config/detekt/detekt.yml` holds, which names the same two loosened rules and the copy …",
              "hash": "babb1f2549ac"
            }
          },
          {
            "text": "The markers bullet names `ExperimentalForInheritanceBotToolsApi` beside the two earlier markers, and the `bottools-core` row of the module table adds the failure base and the `Result` helpers. The coding rules gained the rule on `suspendCatching`, which `ForbiddenMethodCall` enforces, and the rule on the `kotlin.time` types, which `ForbiddenImport` enforces, and a third item on what `config/detekt/detekt.yml` holds: the two guards, the two loosened default rules, and the copy `SampleProject` keeps equal to it.",
            "state": "amended",
            "ref": "final-implementation.md#414-the-documents-name-the-two-default-rules-the-detekt-configuration-loosens",
            "excerpt": {
              "ref": "final-implementation.md#414-the-documents-name-the-two-default-rules-the-detekt-configuration-loosens",
              "heading": "4.14 The documents name the two default rules the detekt configuration loosens",
              "paragraph": "Departs from: `plan.md` §6.9, whose `CHANGELOG.md` entry and `CONTRIBUTING.md` rules name the call ban and the import ban only, and whose \"Coding rules\" list gains two rules. · As built: the `CHANGELOG.md` entry ends with a sentence on the two default rules the configuration loosens (`InjectDispatcher` for test sources, `MaxLineLength` for comment lines). The \"Coding rules\" list of `CONTRIBUTING.md` gains the plan's two rules, each with the detekt rule that enforces it, and a third item on what `config/detekt/detekt.yml` holds, which names the same two loosened rules and the copy …",
              "hash": "babb1f2549ac"
            }
          }
        ],
        "changes": [
          {
            "what": "The `CHANGELOG.md` entry and the coding rules of `CONTRIBUTING.md` also name the two default rules the detekt configuration loosens, `InjectDispatcher` for test sources and `MaxLineLength` for comment lines; the plan's text for these documents names the call ban and the import ban only.",
            "why": "The configuration holds both loosened rules, so a description of the file that named the two guards alone would be incomplete.",
            "when": "s8",
            "ref": "final-implementation.md#414-the-documents-name-the-two-default-rules-the-detekt-configuration-loosens"
          }
        ],
        "files": [
          "README.md",
          "CHANGELOG.md",
          "CONTRIBUTING.md"
        ]
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "failure-and-result",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The ABI dump holds the two markers only, so every public declaration this unit adds must reach it. Two units that touch the dump land one after the other, the later one regenerating it.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — the dump as it stands",
          "`../architecture.md:1062` — two units that touch the dump land one after the other"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-grows-version-kept",
          "name": "The dump regenerated with the unit's public declarations, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each stage that adds public API regenerates `bottools-core`'s ABI dump.",
            "ref": "plan.md#610-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#610-the-abi-dump-and-the-version",
              "heading": "6.10 The ABI dump and the version",
              "paragraph": "Stages s1 to s3, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the diff is reviewed, never edited by hand. Across the three stages it adds `BotToolsException` (abstract, a protected constructor, and whatever synthetic default-argument constructor the compiler emits for it), `ValueFormatException`, the `ResultsKt` facade, and the marker as `public abstract interface annotation class`. The facade's lines are `flatMap`, `foldFailure` and `suspendCatching`, each under its own name: a top-level function that takes or returns …",
              "hash": "a794a7f563e7"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`, and nothing is published.",
            "ref": "plan.md#610-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#610-the-abi-dump-and-the-version",
              "heading": "6.10 The ABI dump and the version",
              "paragraph": "Stages s1 to s3, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the diff is reviewed, never edited by hand. Across the three stages it adds `BotToolsException` (abstract, a protected constructor, and whatever synthetic default-argument constructor the compiler emits for it), `ValueFormatException`, the `ResultsKt` facade, and the marker as `public abstract interface annotation class`. The facade's lines are `flatMap`, `foldFailure` and `suspendCatching`, each under its own name: a top-level function that takes or returns …",
              "hash": "a794a7f563e7"
            }
          }
        ],
        "defense": "`apiCheck` runs inside `check`, so each stage that adds public API regenerates the dump before it ends and the diff is read, never edited by hand. Nothing is published, so the version stays; among the units that touch this dump, this one lands first.",
        "steps": [
          {
            "id": "s1.c",
            "what": "Regenerate `bottools-core`'s dump with the failure base and the parse failure.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`apiCheck` passes in `./gradlew :bottools-core:check`",
            "link": "plan.md#610-the-abi-dump-and-the-version"
          },
          {
            "id": "s2.e",
            "what": "Regenerate it with the `ResultsKt` facade and its four functions under their mangled JVM names.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`apiCheck` passes",
            "link": "plan.md#610-the-abi-dump-and-the-version"
          },
          {
            "id": "s3.c",
            "what": "Regenerate it with the marker, the two existing entries unchanged.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`apiCheck` passes",
            "link": "plan.md#610-the-abi-dump-and-the-version"
          }
        ],
        "tests": [],
        "risks": [
          "Units that touch the dump land one after the other; this one lands first, and each later unit regenerates the dump with its own change",
          "The facade `ResultsKt`, the package names and the helpers' signatures, with the JVM names mangled from them, are fixed for good"
        ],
        "source": "plan.md §6.10",
        "link": "plan.md#610-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "deviated",
        "summary": null,
        "files": [
          "bottools-core/api/bottools-core.api"
        ],
        "changes": [
          {
            "what": "The dump's `ResultsKt` facade holds three functions under their plain JVM names, `flatMap`, `foldFailure` and `suspendCatching`, where the plan expected four under mangled names: `recoverFailure`, inline with a reified type parameter, is compiled as a synthetic method, which the dump leaves out.",
            "why": "The dump is regenerated, never edited by hand, so it records what the compiler emits for the functions as written.",
            "when": "s2",
            "ref": "final-implementation.md#34-the-compiled-facade"
          }
        ],
        "statements": [
          {
            "text": "`bottools-core`'s dump was regenerated with `apiDump` at the end of s1, s2 and s3; its `ResultsKt` facade holds `flatMap`, `foldFailure` and `suspendCatching` under their own names and no line for `recoverFailure`, which the compiler marks synthetic, in place of the four mangled names the plan expected, and `apiCheck` passes against it.",
            "state": "deviated",
            "ref": "final-implementation.md#34-the-compiled-facade",
            "excerpt": {
              "ref": "final-implementation.md#34-the-compiled-facade",
              "heading": "3.4 The compiled facade",
              "paragraph": "`javap` on `com.spartanlabs.bottools.result.ResultsKt` lists `foldFailure`, `flatMap`, `recoverFailure` and `suspendCatching`, each under its own name, and gives `recoverFailure` the flags `ACC_PUBLIC, ACC_STATIC, ACC_FINAL, ACC_SYNTHETIC`. The dump the validator generates has no line for it (§1).",
              "hash": "755e693d57ca"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`, and nothing was published, tagged or released.",
            "state": "as-planned"
          }
        ],
        "tests": "none of its own: `apiCheck` passes against the regenerated dump in the verification (s9)"
      }
    },
    {
      "id": "map-failure",
      "group": "Left for later",
      "name": "A `mapFailure` helper",
      "system": "failure-and-result",
      "where": "`bottools-core`: `com.spartanlabs.bottools.result`",
      "gap": {
        "kind": "missing",
        "summary": "No helper maps one failure to another. The design waits for a second call site before adding one.",
        "evidence": [
          "`../architecture.md:156` — no `mapFailure` helper until a second call site exists",
          "`../research/README.md:543` — a `mapFailure` waits for a second call site"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "wait-for-second-call-site",
          "name": "Left out until a second call site exists",
          "verdict": "accepted",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "add-map-failure-now",
          "name": "`mapFailure` added beside the other helpers now",
          "verdict": "declined",
          "why": "It waits for a second call site.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "No `mapFailure` helper is added: `fold` maps one failure kind to another until a second call site exists.",
            "ref": "plan.md#no-mapfailure-helper",
            "excerpt": {
              "ref": "plan.md#no-mapfailure-helper",
              "heading": "No `mapFailure` helper",
              "paragraph": "Mapping one failure kind to another is `fold(onSuccess = ..., onFailure = { Result.failure(Mapped(it)) })` until a second call site exists (architecture §4). Adding `mapFailure` later is source and binary compatible.",
              "hash": "e64f104ae5ce"
            }
          }
        ],
        "defense": "`fold` already maps one failure kind to another, and a helper added once a second call site exists is source and binary compatible.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#no-mapfailure-helper"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No `mapFailure` helper was added: `Results.kt` holds `foldFailure`, `flatMap`, `recoverFailure` and `suspendCatching` only.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "gate-class-bytes-test",
      "group": "Left for later",
      "name": "The test that reads the gate from class bytes",
      "system": "build-and-ci-skeleton",
      "where": "`bottools-core` component set",
      "gap": {
        "kind": "risk",
        "summary": "The gate can be removed unnoticed, because the validator's dump records nothing of it. This unit adds the marker but gates no interface yet, so there is nothing for such a test to read.",
        "evidence": [
          "`../research/README.md:781` — the validator keeps gated interfaces in the dump and records nothing of the gate",
          "`../architecture.md:1055` — the test that reads the gate from class bytes lands with the keyed stores, unit 6"
        ],
        "source": "../architecture.md §7.1",
        "link": "../architecture.md#71-stability-markers"
      },
      "options": [
        {
          "id": "with-first-gated-port",
          "name": "Left to unit 6, which gates the first ports and adds the test with them",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The test that reads the gate from class bytes is left to #69, which gates the first ports.",
            "ref": "plan.md#no-test-that-reads-the-gate-from-class-bytes",
            "excerpt": {
              "ref": "plan.md#no-test-that-reads-the-gate-from-class-bytes",
              "heading": "No test that reads the gate from class bytes",
              "paragraph": "The test that reads `@SubclassOptInRequired` and the marker from each port's class bytes belongs to unit 6, `storage-keyed-stores` (#69), which gates the first ports. This unit gates no interface; its marker test uses a test-source interface only to prove the marker serves as the gate's argument.",
              "hash": "3af2699bd78f"
            }
          }
        ],
        "defense": "This change gates no interface, so a test of the gate in class bytes would have nothing to read; the marker's own test proves only that it serves as the gate's argument, on a test-source interface. #69 gates the first ports and adds the test with them.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#no-test-that-reads-the-gate-from-class-bytes"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No test reads `@SubclassOptInRequired` from a port's class bytes, as no port is gated yet; the marker's own test reads only the marker's class file. The test stays with #69.",
            "state": "as-planned"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains, at Stable Core, the failure model every later unit fails with: the stackless `BotToolsException` and `ValueFormatException`, the `Result` helpers, `suspendCatching` and the marker that gates implementing a seam; `foldFailure` throws a captured cancellation wrapped in an `IllegalStateException`. The shared detekt configuration gains two guards that hold every library module and every sample build, and loosens two default rules for test sources and comment lines. Nothing is published and the version stays at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the new API reaches consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "failure-and-result",
        "effect": "additive",
        "summary": "Its public API gains the failure base and the parse failure, the three `Result` helpers and `suspendCatching` on the facade `ResultsKt`, and the inheritance marker, all at Stable Core. Its ABI dump records them but for `recoverFailure`, which the compiler marks synthetic, and records no inline body. It asks nothing new of a consumer at runtime: kotlinx-coroutines is already an `api` dependency.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Contributors to this repository",
        "kind": "operator",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "A call of `mapCatching` or `recoverCatching` in any source set of a library module, or an import of `java.time.Instant`, `Clock` or `Duration` in `bottools-core`, now fails `check`; no source trips either today. The same configuration loosens two default rules in every library module: `InjectDispatcher` leaves test sources alone, and `MaxLineLength` leaves comment lines alone.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "build-logic's nested builds",
        "kind": "system",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "Every sample project writes the repository's own detekt configuration, so every nested build that runs a detekt task runs the two guards and the two loosened rules as well; none of their samples trips the guards.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The CI workflows",
        "kind": "system",
        "system": "build-and-ci-skeleton",
        "effect": "additive",
        "summary": "The build job runs the new tests of every set, since `test` runs every set in a library module, and the two guards and the two loosened rules in every module's detekt tasks. The build-logic job runs the extended gating test and the four nested-build classes of the detekt configuration, each of the three new ones adding a nested build of some minutes.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The later units of the phase and the neighbouring issues (#65 to #72, #5 to #8)",
        "kind": "system",
        "system": "failure-and-result",
        "effect": "additive",
        "summary": "They build on the failure base, the parse failure's exact shape, the helpers, `suspendCatching` and the inheritance marker, and are held by the two guards.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Code of the later units and phases",
        "need": "required",
        "system": "failure-and-result",
        "summary": "Wrap every suspend call with `suspendCatching`, never `runCatching`, `mapCatching` or `recoverCatching`; map a captured `CancellationException`, an inner timeout's above all, to a failure kind of its own before a chain ends in `foldFailure`; use the `kotlin.time` types in `bottools-core`; extend `BotToolsException` through its protected constructor, passing the cause where a kind wraps lower-level behaviour; give `ValueFormatException` a constant phrase, never the input.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "#65, the test-fixtures packaging",
        "need": "required",
        "system": "build-and-ci-skeleton",
        "summary": "Whichever of the two lands second rebases `config/detekt/detekt.yml` and makes the sample projects' copy equal to it again; the file keeps one `style:` key, and neither guard takes an `excludes`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Consumers of `bottools-core`",
        "need": "none",
        "system": "failure-and-result",
        "summary": "Nothing to change: the additions are new API, and the test library reaches no published metadata.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`BotToolsException`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "failure-and-result",
        "summary": "The abstract, stackless base of every expected failure, in `com.spartanlabs.bottools.failure`; any module, application or plugin extends it through its protected constructor.",
        "link": "plan.md#61-the-failure-base-and-parse-failure"
      },
      {
        "surface": "`ValueFormatException`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "failure-and-result",
        "summary": "The open parse failure: it carries only `expected`, has no cause, and a blank phrase throws `IllegalArgumentException`.",
        "link": "plan.md#61-the-failure-base-and-parse-failure"
      },
      {
        "surface": "`foldFailure`, `flatMap`, `recoverFailure`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "failure-and-result",
        "summary": "Public, non-suspend `inline` helpers on `Result`, in `com.spartanlabs.bottools.result` on the facade `ResultsKt`, with no `contract`. `foldFailure` hands a `BotToolsException` to `onFailure`, throws a captured `CancellationException` as the cause of an `IllegalStateException`, and rethrows any other failure, the same instance.",
        "link": "plan.md#143-foldfailure-and-a-captured-cancellation"
      },
      {
        "surface": "`suspendCatching`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "failure-and-result",
        "summary": "A non-inline suspend function that returns a `Result`, letting the caller's own cancellation propagate and never catching an `Error`.",
        "link": "plan.md#63-suspendcatching"
      },
      {
        "surface": "`ExperimentalForInheritanceBotToolsApi`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "build-and-ci-skeleton",
        "summary": "An error-level opt-in marker with an empty `@Target()` and binary retention, applied only as the argument of `@SubclassOptInRequired` and `@OptIn`; it stays out of `nonPublicMarkers`.",
        "link": "plan.md#64-the-inheritance-marker"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "what": "Comment lines, KDoc included, are exempt from detekt's line-length limit in every library module, through the shared configuration's new `MaxLineLength` entry.",
        "why": "The KDoc's contract table of `suspendCatching` has rows longer than the limit, and a table row cannot wrap.",
        "when": "s2",
        "entry": "downstream.1",
        "system": "build-and-ci-skeleton",
        "ref": "final-implementation.md#43-maxlinelength-leaves-comment-lines-alone"
      },
      {
        "what": "Test sources are exempt from detekt's `InjectDispatcher` in every library module, through the shared configuration's new `excludes` entry, so a test may name the dispatcher it runs on.",
        "why": "The cross-module guard runs each case on `runBlocking(Dispatchers.Default)`, as planned, and the default rule reports a dispatcher named in code.",
        "when": "s5",
        "ref": "final-implementation.md#44-injectdispatcher-leaves-test-sources-alone",
        "entry": "downstream.1",
        "system": "build-and-ci-skeleton"
      },
      {
        "what": "The ABI dump records three of the four `ResultsKt` functions, `flatMap`, `foldFailure` and `suspendCatching`, under their own names, and no line for `recoverFailure`, which the compiler marks synthetic; the plan expected the four under mangled JVM names.",
        "why": "The plan's description of the generated dump did not hold: a top-level function that takes or returns `kotlin.Result` keeps its name on the JVM here, and the validator leaves a synthetic member out of a dump.",
        "when": "s2",
        "ref": "final-implementation.md#34-the-compiled-facade",
        "entry": "downstream.0",
        "system": "failure-and-result"
      },
      {
        "what": "`foldFailure` throws a captured `CancellationException` as the cause of an `IllegalStateException`, so a coroutine that folds one fails instead of ending as if it had been cancelled; the plan had it rethrow every failure that is not a `BotToolsException`.",
        "why": "A captured cancellation, an inner timeout's above all, rethrown at the end of a chain ended the coroutine as if it had been cancelled and hid the failure; the plan's section 14 makes `foldFailure` throw it wrapped (goal 7).",
        "when": "r1",
        "entry": "api.2",
        "system": "failure-and-result",
        "ref": "plan.md#143-foldfailure-and-a-captured-cancellation"
      },
      {
        "what": "The code of the later units maps a captured `CancellationException` to a failure kind of its own before a chain ends in `foldFailure`.",
        "why": "`foldFailure` throws a captured cancellation wrapped in an `IllegalStateException`, which fails the calling coroutine.",
        "when": "r1",
        "entry": "adaptation.0",
        "system": "failure-and-result",
        "ref": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "what": "The build job runs `bottools-core`'s new gating, deterministic and nonfunctional tests, since `test` runs every set in a library module.",
        "why": "The four units of `bottools-core` are tested in every set that applies to them (the plan's goal 8).",
        "when": "r4",
        "entry": "downstream.3",
        "system": "failure-and-result",
        "ref": "plan.md#145-the-gating-deterministic-and-nonfunctional-sets"
      },
      {
        "what": "The build-logic job runs a third new nested-build class, the proof of the two loosened detekt rules, and the gating test pins their entries.",
        "why": "The two default rules the configuration loosens are held to exactly what it says (the plan's goal 9).",
        "when": "r5",
        "entry": "downstream.3",
        "system": "build-and-ci-skeleton",
        "ref": "plan.md#146-the-two-loosened-detekt-rules"
      }
    ],
    "dump": {
      "computed": {
        "base": "84ed6ea",
        "merge": "d08368e",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 6,
            "classes": 2,
            "members": 0
          },
          "after": {
            "lines": 25,
            "classes": 6,
            "members": 7
          },
          "classes": {
            "added": [
              "ExperimentalForInheritanceBotToolsApi",
              "BotToolsException",
              "ValueFormatException",
              "ResultsKt"
            ],
            "removed": []
          },
          "members": {
            "added": 7,
            "removed": []
          },
          "addedKinds": {
            "annotation": 1,
            "abstract": 1,
            "open": 1,
            "final": 1
          },
          "seams": [
            {
              "name": "BotToolsException",
              "kind": "abstract",
              "members": 2,
              "implementations": [
                {
                  "name": "ValueFormatException",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            }
          ]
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
    "base": "main",
    "updated": "2026-12-13T08:11:06Z",
    "added": [
      {
        "class": "com.spartanlabs.testing.component.bottools.result.FoldFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
        "tests": 8,
        "rows": [
          "result-helpers"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.result.RecoverFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
        "tests": 9,
        "rows": [
          "result-helpers"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.result.SuspendCatchingTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
        "tests": 13,
        "rows": [
          "suspend-catching",
          "coroutines-test-entry"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.result.FlatMapTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
        "tests": 6,
        "rows": [
          "result-helpers"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.failure.BotToolsExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
        "tests": 9,
        "rows": [
          "failure-base"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.failure.ValueFormatExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
        "tests": 11,
        "rows": [
          "failure-base"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.annotation.ExperimentalForInheritanceBotToolsApiTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
        "tests": 8,
        "rows": [
          "inheritance-marker"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.bottools.linkage.ResultHelpersLinkageTest",
        "module": "bottools-data-sqlite",
        "testSet": "integration",
        "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt",
        "tests": 29,
        "rows": [
          "cross-module-guard",
          "result-helpers",
          "suspend-catching",
          "failure-base",
          "coroutines-test-entry"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 29,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektForbiddenMethodCallIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
        "tests": 7,
        "rows": [
          "source-guards"
        ],
        "stage": "s7",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektForbiddenImportIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
        "tests": 7,
        "rows": [
          "source-guards"
        ],
        "stage": "s7",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.bottools.failure.BotToolsExceptionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
        "tests": 1,
        "rows": [
          "failure-base"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.bottools.failure.ValueFormatExceptionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
        "tests": 1,
        "rows": [
          "failure-base"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.bottools.result.ResultsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
        "tests": 1,
        "rows": [
          "result-helpers",
          "suspend-catching"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.bottools.annotation.ExperimentalForInheritanceBotToolsApiGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt",
        "tests": 1,
        "rows": [
          "inheritance-marker"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.bottools.failure.ValueFormatExceptionDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
        "tests": 1,
        "rows": [
          "failure-base"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.bottools.result.ResultsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt",
        "tests": 3,
        "rows": [
          "result-helpers"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.bottools.failure.BotToolsExceptionNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt",
        "tests": 1,
        "rows": [
          "failure-base"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektLoosenedRulesIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt",
        "tests": 7,
        "rows": [
          "source-guards",
          "suspend-catching",
          "cross-module-guard"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      }
    ],
    "amended": [
      {
        "class": "com.spartanlabs.testing.gating.bottools.buildlogic.RootScriptsAgreementGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
        "tests": 14,
        "rows": [
          "source-guards"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektSuspendFunSwallowedCancellationIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt",
        "tests": 10,
        "rows": [
          "detekt-fixture"
        ],
        "stage": "s7",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "ExperimentalBotToolsApiTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "SupportedExtensionTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "JdaKtxLinkageTest",
        "module": "bottools-core",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        }
      },
      {
        "class": "BuildLogicPluginsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-13T07:53:14Z",
          "pass": 2
        }
      },
      {
        "class": "WorkflowsAgreementGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-13T07:53:14Z",
          "pass": 2
        }
      },
      {
        "class": "KotlinLibraryConventionIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "DokkaConventionIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "JavaFloorCheckIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "LoggingBackendCheckIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "ConfigurationCacheReuseNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T05:06:38Z"
        }
      },
      {
        "class": "SerializationLinkageTest",
        "module": "bottools-stats",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T08:11:06Z"
        },
        "testSet": "integration"
      },
      {
        "class": "ApiValidationIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "UmbrellaJarsIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "ReleasableMetadataIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "TestSetSelectionIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "PublishedJvmVersionAttributeIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      },
      {
        "class": "VerifyNoLoggingBackendRegistrationIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-13T07:53:14Z"
        }
      }
    ]
  },
  "roadmap": {
    "issue": 4,
    "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
    "asOf": "2026-12-06",
    "items": [
      {
        "issue": 64,
        "title": "Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker",
        "state": "OPEN"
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
      "note": "The test that reads the gate from class bytes and the first gated ports; also `kotlinx-coroutines-test` in core's test fixtures, on this change's catalog entry"
    },
    {
      "name": "`mapFailure`",
      "note": "Added by the first unit with a second call site"
    },
    {
      "name": "A `detektTestFixtures` seed for the two guards",
      "note": "Whichever change first applies `java-test-fixtures` to a sample project (#65) or to `bottools-core` (#69)"
    },
    {
      "name": "A detekt bump",
      "note": "Re-runs the three nested-build classes of the guards; at 2.0.0-alpha.7 the configuration's keys and its copy are checked again"
    },
    {
      "name": "A Kotlin version move",
      "note": "Runs the cross-module guard; a helper that fails it becomes non-inline before `1.0.0`"
    }
  ],
  "documents": [
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the change file by file: its stages, tests, risks and the interfaces with the sibling units"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "the published API, the blast radius, adoption, the sibling units, known gaps and follow-ups"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the evidence for the two source guards, verified"
    },
    {
      "label": "detekt's forbidden rules",
      "path": "research/detekt-forbidden-rules.md",
      "note": "what detekt 2.0.0-alpha.6's `ForbiddenMethodCall` and `ForbiddenImport` match and where they run"
    },
    {
      "label": "Phase design",
      "path": "../architecture.md",
      "note": "the phase's architecture, unit `failure-foundations` in §13.1"
    },
    {
      "label": "As built",
      "path": "final-implementation.md",
      "note": "what the change built and measured on its branch, and each difference from the plan"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "Two stage reports the run sent earlier, s5 current (at 22:57:23Z) and s5 done with s6 current (at 23:05:12Z), arrived only at 23:53:50Z, after the reports of 23:05:12Z (s3 to s5 done, s6 current), which replaced both, and of 23:22:07Z (s6 done, s7 current) had been recorded. They were recorded over the newer state at the time of their arrival: s5 took 23:53:50Z as its start and its end and the second report's words as its report, s6 was named current again from 23:53:50Z and lost its end and its report, s7 went back to to come, the WIP line, the glow and the last event became those of the older report, the Row of the detekt fixture of the shipped shape, which s7 builds, went back to pending, and the trail gained the entry \"s4 done; s5 current: Cross-module guard\" after the entry for s7. The board is put back to its state after the report of 23:22:07Z: s5 done at 23:05:12Z with that report's words, s6 started at 23:05:12Z and done at 23:22:07Z with its report, s7 current since 23:22:07Z, and the extra trail entry removed. The rebuilt state is confirmed by replaying the two older reports onto it, which gives the board exactly as it stood before this correction.",
        "when": "2026-12-13"
      },
      {
        "what": "The two amended statements and the change of the Row for `README.md` and `CHANGELOG.md` referred to the as-built record's section by the anchor it had before the record numbered its headings, `#the-documents-name-the-two-default-rules-the-detekt-configuration-loosens`, which names no section now. They refer to the same section under its numbered heading, 4.14, `#414-the-documents-name-the-two-default-rules-the-detekt-configuration-loosens`, checked against the record's headings, and its excerpt is copied again from it.",
        "when": "2026-12-13"
      },
      {
        "what": "Quality Review 1 was recorded without the two severities the run sent beside its kinds (2 minor, 9 other), its line reading \"11 findings (7 test, 4 code)\". The reading of that form was fixed and the event raised again with its own facts; with nothing recorded since, it applied in place at the verdict's time, restoring the severities and the line \"11 findings (2 minor, 9 other; 7 test, 4 code)\", the note and the glow kept, and the board's check passed.",
        "when": "2026-12-13"
      },
      {
        "what": "The As built Cell of the Row for `suspendCatching` said that neither the KDoc nor the body of the function holds the note that the first statement of its `catch` must not be reformatted, and referred to the as-built record's section 4.15 under a heading it does not have, `#415-resultskt-holds-no-note-that-the-ensureactive-line-must-not-be-reformatted`. The record, from its first commit (8e5960b), says the note is the second sentence of the line comment above the function, and `Results.kt` holds it there. The statement and the change now say so, and refer to the section under its heading, `#415-the-note-that-the-ensureactive-line-must-not-be-reformatted-is-in-the-comment-above-suspendcatching`, checked against the record's headings and the code; the statement stays deviated, as the plan asks for the note in the KDoc and beside the line.",
        "when": "2026-12-13"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html"
  }
}
);
