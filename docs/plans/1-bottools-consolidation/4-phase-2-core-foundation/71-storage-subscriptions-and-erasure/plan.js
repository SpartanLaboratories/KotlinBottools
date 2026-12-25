/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 71,
  "slug": "71-storage-subscriptions-and-erasure",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure",
  "kind": "issue",
  "title": "Subscriptions and erasure",
  "issueTitle": "Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite",
  "function": "`bottools-core` can store a person's game accounts, a guild's settings, a job's state and a plugin's entries, but not what a bot polls, and it cannot erase a person's data in one step. This run adds the last two of the six storage ports. `SubscriptionStore` records which channel follows which source, how far each poll came and whether it still works, and returns the most overdue subscriptions first. `UserDataEraser` erases what every store holds of a person or a guild in one atomic operation and reports the counts. `InMemoryStorage` then implements all six ports, `Flow` helpers read the paged lists, and the contract suite covers every port, which meets the first acceptance criterion of #4. The durable store follows in #6. Unit 8 of #4, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-24T04:24:45Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-71-subscriptions-and-erasure",
  "baseline": {
    "ref": "main",
    "sha": "beedfda1add0302d131269eed6a24b318e115ba7",
    "date": "2026-12-23"
  },
  "asBuilt": {
    "sha": "8224a777693f7773dc284231bf987d31f00798c0",
    "merge": "8224a777693f7773dc284231bf987d31f00798c0",
    "pr": 90,
    "date": "2026-12-24",
    "at": "2026-12-24T15:34:41Z",
    "footprint": {
      "computed": {
        "base": "2dd937d",
        "merge": "8224a77",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 85,
        "add": 44410,
        "del": 10123,
        "byKind": {
          "code": {
            "files": 24,
            "add": 2319,
            "del": 51
          },
          "tests": {
            "files": 16,
            "add": 1263,
            "del": 39
          },
          "dump": {
            "files": 1,
            "add": 116,
            "del": 1
          },
          "documents": {
            "files": 12,
            "add": 3419,
            "del": 4
          },
          "boards": {
            "files": 32,
            "add": 37293,
            "del": 10028
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 41,
          "add": 40694,
          "del": 10028,
          "kinds": {
            "documents": 3401,
            "boards": 47321
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 24,
              "add": 39066,
              "del": 9452,
              "kinds": {
                "documents": 3401,
                "boards": 45117
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 21,
                  "add": 38091,
                  "del": 9287,
                  "kinds": {
                    "documents": 3401,
                    "boards": 43977
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 18,
                      "add": 37462,
                      "del": 9231,
                      "kinds": {
                        "documents": 3401,
                        "boards": 43292
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 17,
              "add": 1628,
              "del": 576,
              "kinds": {
                "boards": 2204
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/storage/",
                  "files": 4,
                  "add": 1342,
                  "del": 354,
                  "kinds": {
                    "boards": 1696
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/ids-and-names/",
                  "files": 4,
                  "add": 76,
                  "del": 56,
                  "kinds": {
                    "boards": 132
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/logging-events/",
                  "files": 2,
                  "add": 28,
                  "del": 28,
                  "kinds": {
                    "boards": 56
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/text-codecs/",
                  "files": 2,
                  "add": 28,
                  "del": 28,
                  "kinds": {
                    "boards": 56
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 41,
          "add": 3698,
          "del": 91,
          "kinds": {
            "code": 2370,
            "tests": 1302,
            "dump": 117
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 40,
              "add": 3582,
              "del": 90,
              "kinds": {
                "code": 2370,
                "tests": 1302
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 16,
                  "add": 1263,
                  "del": 39,
                  "kinds": {
                    "tests": 1302
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 16,
                      "add": 1263,
                      "del": 39,
                      "kinds": {
                        "tests": 1302
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 19,
                  "add": 1251,
                  "del": 35,
                  "kinds": {
                    "code": 1286
                  },
                  "system": "storage",
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 19,
                      "add": 1251,
                      "del": 35,
                      "kinds": {
                        "code": 1286
                      },
                      "system": "storage"
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/testFixtures/",
                  "files": 5,
                  "add": 1068,
                  "del": 16,
                  "kinds": {
                    "code": 1084
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/testFixtures/kotlin/",
                      "files": 5,
                      "add": 1068,
                      "del": 16,
                      "kinds": {
                        "code": 1084
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "bottools-core/api/",
              "files": 1,
              "add": 116,
              "del": 1,
              "kinds": {
                "dump": 117
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/dashboard.html",
          "add": 9958,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 3293,
          "del": 2425,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 3258,
          "del": 2390,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 3258,
          "del": 2390,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/plan.js",
          "add": 4304,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/plan.json",
          "add": 4301,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/plan.md",
          "add": 2846,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/dashboard.html",
          "add": 1897,
          "del": 676,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/plan.js",
          "add": 1896,
          "del": 675,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/plan.json",
          "add": 1896,
          "del": 675,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/index.html",
          "add": 680,
          "del": 186,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/content.json",
          "add": 625,
          "del": 149,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/SubscriptionStoreContract.kt",
          "add": 655,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 325,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 325,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 325,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/UserDataEraserContract.kt",
          "add": 354,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
          "add": 336,
          "del": 7,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePagesTest.kt",
          "add": 296,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 233,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/consequences.md",
          "add": 260,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionStore.kt",
          "add": 257,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/final-implementation.md",
          "add": 230,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt",
          "add": 188,
          "del": 17,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 198,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 198,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoragePages.kt",
          "add": 177,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 86,
          "del": 64,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
          "add": 124,
          "del": 19,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionRows.kt",
          "add": 135,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
          "add": 122,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/api/bottools-core.api",
          "add": 116,
          "del": 1,
          "bin": false,
          "kind": "dump",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 55,
          "del": 33,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/ErasureReportTest.kt",
          "add": 84,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/ids-and-names/index.html",
          "add": 47,
          "del": 37,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionHealth.kt",
          "add": 75,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/ErasureReport.kt",
          "add": 69,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/Subscription.kt",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/UserDataEraser.kt",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt",
          "add": 65,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionKey.kt",
          "add": 66,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/ErasureReportDeterministicTest.kt",
          "add": 62,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
          "add": 58,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionSubject.kt",
          "add": 48,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DuePosition.kt",
          "add": 47,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "docs/dashboards/logging-events/index.html",
          "add": 23,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/index.html",
          "add": 23,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/workspace.dsl",
          "add": 30,
          "del": 12,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/StorageUnderTest.kt",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt",
          "add": 22,
          "del": 6,
          "bin": false,
          "kind": "code",
          "system": "storage"
        }
      ],
      "rest": {
        "files": 35,
        "add": 317,
        "del": 85
      }
    }
  },
  "systems": [
    {
      "slug": "storage",
      "name": "Storage",
      "slot": 3,
      "top": "Storage",
      "status": "built",
      "board": "docs/dashboards/storage/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-24T15:39:37Z",
    "updated": "2026-12-24T15:39:37Z",
    "detail": "Landed in PR #90.",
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
        "text": "Does this run also take the follow-up that gives the reason of a @Suppress one place in all the files that have it?",
        "options": [
          "Include it",
          "Leave it out"
        ],
        "answer": "Include it",
        "asked": "2026-12-24T04:24:52Z",
        "answered": "2026-12-24T04:27:41Z"
      },
      {
        "text": "When is a resumed subscription checked again?",
        "options": [
          "The caller says when",
          "The stored next check time stays",
          "Always at once"
        ],
        "answer": "The caller says when",
        "asked": "2026-12-24T04:52:04Z",
        "answered": "2026-12-24T05:06:23Z"
      },
      {
        "text": "Can a new subscription start from a known point?",
        "options": [
          "Yes, an optional starting cursor",
          "No, always empty"
        ],
        "answer": "Yes, an optional starting cursor",
        "asked": "2026-12-24T04:52:04Z",
        "answered": "2026-12-24T05:06:23Z"
      },
      {
        "text": "Which paged reads get a page-by-page helper?",
        "options": [
          "All four",
          "Due subscriptions and a guild's plugin entries",
          "Due subscriptions only",
          "The two subscription reads"
        ],
        "answer": "All four",
        "asked": "2026-12-24T04:52:04Z",
        "answered": "2026-12-24T05:06:23Z"
      },
      {
        "text": "Is the stored last error cleared once a subscription works again?",
        "options": [
          "Cleared by a success and by a resume",
          "Kept until the next failure",
          "Cleared by a success, kept by a resume"
        ],
        "answer": "Cleared by a success and by a resume",
        "asked": "2026-12-24T04:52:04Z",
        "answered": "2026-12-24T05:06:23Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "Texts, times and values",
        "state": "done",
        "rows": [
          "subscription-store",
          "subscription-health",
          "due-reads",
          "abi-dump-and-version"
        ],
        "brief": "Stores cut a time and order texts in one way, and the values of a subscription check themselves when they are made",
        "kind": "work",
        "steps": [
          {
            "id": "rules",
            "name": "the text and time rules",
            "state": "done",
            "finished": "2026-12-24T06:32:03Z"
          },
          {
            "id": "values",
            "name": "the five value types",
            "state": "done",
            "finished": "2026-12-24T06:32:03Z"
          },
          {
            "id": "checks",
            "name": "their component and deterministic tests",
            "state": "done",
            "finished": "2026-12-24T06:33:47Z"
          }
        ],
        "started": "2026-12-24T06:30:37Z",
        "finished": "2026-12-24T06:33:47Z",
        "report": "Every store orders texts by their UTF-8 bytes and cuts a time to whole milliseconds through one definition each, and the five values of a subscription refuse a wrong text or count when they are made. The API dump grows from 499 to 562 lines with no line removed. `:bottools-core:check` passes."
      },
      {
        "id": "s2",
        "name": "Subscriptions",
        "state": "done",
        "rows": [
          "subscription-store",
          "subscription-health",
          "due-reads",
          "in-memory-storage",
          "contract-suite",
          "implementation-gate",
          "abi-dump-and-version"
        ],
        "brief": "The subscription store exists, and the in-memory store keeps its contract, on the caller's thread and on another",
        "kind": "work",
        "steps": [
          {
            "id": "port",
            "name": "SubscriptionStore, its dataset name and the comments that change",
            "state": "done",
            "finished": "2026-12-24T06:35:01Z"
          },
          {
            "id": "memory",
            "name": "SubscriptionRows and InMemoryStorage",
            "state": "done",
            "finished": "2026-12-24T06:35:35Z"
          },
          {
            "id": "suite",
            "name": "the shared support and SubscriptionStoreContract",
            "state": "done",
            "finished": "2026-12-24T06:37:08Z"
          },
          {
            "id": "runs",
            "name": "SuspendingStorage and the two runners",
            "state": "done",
            "finished": "2026-12-24T06:37:51Z"
          }
        ],
        "started": "2026-12-24T06:33:47Z",
        "finished": "2026-12-24T06:37:51Z",
        "report": "`SubscriptionStore` exists and `InMemoryStorage` implements it. The 39 cases of its contract pass over the in-memory store and over one that runs each call on another dispatcher. The API dump grows to 593 lines; the one changed line is the header of `InMemoryStorage`. `:bottools-core:check` passes."
      },
      {
        "id": "s3",
        "name": "Erasure",
        "state": "done",
        "rows": [
          "user-data-eraser",
          "erasure-report",
          "in-memory-storage",
          "contract-suite",
          "implementation-gate",
          "abi-dump-and-version"
        ],
        "brief": "All of a person's or a guild's data is removed in one step, and a report says what went",
        "kind": "work",
        "steps": [
          {
            "id": "port",
            "name": "ErasureReport and UserDataEraser",
            "state": "done",
            "finished": "2026-12-24T06:38:26Z"
          },
          {
            "id": "memory",
            "name": "InMemoryStorage as an eraser",
            "state": "done",
            "finished": "2026-12-24T06:38:44Z"
          },
          {
            "id": "suite",
            "name": "StorageUnderTest, UserDataEraserContract, SuspendingStorage and its two runners",
            "state": "done",
            "finished": "2026-12-24T06:39:31Z"
          },
          {
            "id": "report",
            "name": "the report's tests",
            "state": "done",
            "finished": "2026-12-24T06:40:24Z"
          }
        ],
        "started": "2026-12-24T06:37:51Z",
        "finished": "2026-12-24T06:40:24Z",
        "report": "`UserDataEraser` removes everything the stores hold of a person or a guild in one step, and `ErasureReport` counts what went. The 9 cases of its contract pass over the in-memory store and over one that runs each call on another dispatcher, so all six ports have a contract class that `InMemoryStorage` passes. The API dump grows to 614 lines. `:bottools-core:check` passes."
      },
      {
        "id": "s4",
        "name": "Page helpers",
        "state": "done",
        "rows": [
          "flow-page-helpers"
        ],
        "brief": "Every paged list can be read as a Flow of pages",
        "kind": "work",
        "steps": [
          {
            "id": "helpers",
            "name": "StoragePages.kt",
            "state": "done",
            "finished": "2026-12-24T06:41:35Z"
          },
          {
            "id": "tests",
            "name": "StoragePagesTest",
            "state": "done",
            "finished": "2026-12-24T06:42:24Z"
          }
        ],
        "started": "2026-12-24T06:40:24Z",
        "finished": "2026-12-24T06:42:24Z",
        "report": "`dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` read each paged list as a `Flow` of pages, and end on a short page or on a failure. The API dump stays at 614 lines, because the helpers are Experimental. `:bottools-core:check` passes."
      },
      {
        "id": "s5",
        "name": "Gate, smoke and load",
        "state": "done",
        "rows": [
          "implementation-gate",
          "in-memory-storage"
        ],
        "brief": "No port can lose its gate unnoticed, and the in-memory store holds up under threads and size",
        "kind": "work",
        "steps": [
          {
            "id": "gate",
            "name": "the gate test's list",
            "state": "done",
            "finished": "2026-12-24T06:42:46Z"
          },
          {
            "id": "smoke",
            "name": "the gating cases",
            "state": "done",
            "finished": "2026-12-24T06:44:17Z"
          },
          {
            "id": "load",
            "name": "the nonfunctional cases",
            "state": "done",
            "finished": "2026-12-24T06:44:39Z"
          }
        ],
        "started": "2026-12-24T06:42:24Z",
        "finished": "2026-12-24T06:44:39Z",
        "report": "The gate test reads all six ports, twelve new smoke cases cover the subscriptions, the erasure and the page helpers, and the load cases hold eight threads and a hundred times as many rows to the same bounds as before. No value and no failure shows a target, a cursor, an error or a reason. `:bottools-core:check` passes."
      },
      {
        "id": "s6",
        "name": "Documents and comments",
        "state": "done",
        "rows": [
          "readme-changelog",
          "suppress-reasons"
        ],
        "brief": "The repository's documents describe what was added, and the reason of each suppression stands in one place",
        "kind": "work",
        "steps": [
          {
            "id": "documents",
            "name": "README.md, CHANGELOG.md and CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-24T06:45:00Z"
          },
          {
            "id": "comments",
            "name": "the two reasons that move",
            "state": "done",
            "finished": "2026-12-24T06:45:08Z"
          }
        ],
        "started": "2026-12-24T06:44:39Z",
        "finished": "2026-12-24T06:45:08Z",
        "report": "The README, the changelog and the contributing guide describe the subscriptions, the erasure and the page helpers. The reason of each `@Suppress` in the main sources now stands directly above the annotation."
      },
      {
        "id": "s7",
        "name": "Proof",
        "state": "done",
        "rows": [
          "contract-suite",
          "abi-dump-and-version"
        ],
        "brief": "The module, what it publishes and the API reference pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "core",
            "name": "check bottools-core",
            "state": "done",
            "finished": "2026-12-24T06:45:43Z"
          },
          {
            "id": "sets",
            "name": "run each set's task",
            "state": "done",
            "finished": "2026-12-24T06:45:56Z"
          },
          {
            "id": "publication",
            "name": "read the generated POM and module metadata",
            "state": "done",
            "finished": "2026-12-24T06:46:04Z"
          },
          {
            "id": "reference",
            "name": "check the umbrella's jars and the aggregated reference",
            "state": "done",
            "finished": "2026-12-24T06:46:37Z"
          }
        ],
        "started": "2026-12-24T06:45:08Z",
        "finished": "2026-12-24T06:46:37Z",
        "report": "`:bottools-core:check` passes: 626 tests in 88 classes, none failed or skipped (gating 49, component 463, deterministic 82, integration 15, nonfunctional 17). Each set's own task passes and holds the new classes. The generated POM and module metadata name no test fixtures and no test library. The umbrella's sources and javadoc jars and the aggregated API reference pass their checks. The API dump has 614 lines.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "remediation",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 3's findings",
          "state": "done",
          "finished": "2026-12-24T14:16:28Z",
          "report": "The three cases the third quality pass asked for are added: a throwing and a buffered page collection and the cost of a due read behind paused rows. The module's checks pass with 633 tests, no code changed, and the run goes on without a further pass as decided."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-24T15:39:37Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-24T04:24:45Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-24T04:24:45Z",
          "ended": "2026-12-24T04:24:52Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-24T04:24:45Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "Does this run also take the follow-up that gives the reason of a @Suppress one place in all the files that have it?",
              "options": [
                "Include it",
                "Leave it out"
              ],
              "answer": "Include it",
              "asked": "2026-12-24T04:24:52Z",
              "answered": "2026-12-24T04:27:41Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-24T04:27:41Z",
          "ended": "2026-12-24T04:52:04Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "resumed",
            "at": "2026-12-24T04:27:41Z"
          },
          "detail": "The run takes the @Suppress comment placement follow-up too.",
          "interview": [
            {
              "text": "Does this run also take the follow-up that gives the reason of a @Suppress one place in all the files that have it?",
              "options": [
                "Include it",
                "Leave it out"
              ],
              "answer": "Include it",
              "asked": "2026-12-24T04:24:52Z",
              "answered": "2026-12-24T04:27:41Z"
            },
            {
              "text": "When is a resumed subscription checked again?",
              "options": [
                "The caller says when",
                "The stored next check time stays",
                "Always at once"
              ],
              "answer": "The caller says when",
              "asked": "2026-12-24T04:52:04Z",
              "answered": "2026-12-24T05:06:23Z"
            },
            {
              "text": "Can a new subscription start from a known point?",
              "options": [
                "Yes, an optional starting cursor",
                "No, always empty"
              ],
              "answer": "Yes, an optional starting cursor",
              "asked": "2026-12-24T04:52:04Z",
              "answered": "2026-12-24T05:06:23Z"
            },
            {
              "text": "Which paged reads get a page-by-page helper?",
              "options": [
                "All four",
                "Due subscriptions and a guild's plugin entries",
                "Due subscriptions only",
                "The two subscription reads"
              ],
              "answer": "All four",
              "asked": "2026-12-24T04:52:04Z",
              "answered": "2026-12-24T05:06:23Z"
            },
            {
              "text": "Is the stored last error cleared once a subscription works again?",
              "options": [
                "Cleared by a success and by a resume",
                "Kept until the next failure",
                "Cleared by a success, kept by a resume"
              ],
              "answer": "Cleared by a success and by a resume",
              "asked": "2026-12-24T04:52:04Z",
              "answered": "2026-12-24T05:06:23Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-24T05:06:23Z",
          "ended": "2026-12-24T05:07:00Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-24T05:06:23Z"
          },
          "detail": "All four recommendations taken: the caller gives the resume time, a subscription may start from a cursor, all four paged reads get a helper, and a success or a resume clears the last error.",
          "interview": [
            {
              "text": "Does this run also take the follow-up that gives the reason of a @Suppress one place in all the files that have it?",
              "options": [
                "Include it",
                "Leave it out"
              ],
              "answer": "Include it",
              "asked": "2026-12-24T04:24:52Z",
              "answered": "2026-12-24T04:27:41Z"
            },
            {
              "text": "When is a resumed subscription checked again?",
              "options": [
                "The caller says when",
                "The stored next check time stays",
                "Always at once"
              ],
              "answer": "The caller says when",
              "asked": "2026-12-24T04:52:04Z",
              "answered": "2026-12-24T05:06:23Z"
            },
            {
              "text": "Can a new subscription start from a known point?",
              "options": [
                "Yes, an optional starting cursor",
                "No, always empty"
              ],
              "answer": "Yes, an optional starting cursor",
              "asked": "2026-12-24T04:52:04Z",
              "answered": "2026-12-24T05:06:23Z"
            },
            {
              "text": "Which paged reads get a page-by-page helper?",
              "options": [
                "All four",
                "Due subscriptions and a guild's plugin entries",
                "Due subscriptions only",
                "The two subscription reads"
              ],
              "answer": "All four",
              "asked": "2026-12-24T04:52:04Z",
              "answered": "2026-12-24T05:06:23Z"
            },
            {
              "text": "Is the stored last error cleared once a subscription works again?",
              "options": [
                "Cleared by a success and by a resume",
                "Kept until the next failure",
                "Cleared by a success, kept by a resume"
              ],
              "answer": "Cleared by a success and by a resume",
              "asked": "2026-12-24T04:52:04Z",
              "answered": "2026-12-24T05:06:23Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-24T05:07:00Z",
          "ended": "2026-12-24T06:29:18Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-24T06:28:14Z"
          },
          "detail": "consequences.md records the new public API, what the change touches, what the units and issues around it take from it, the known gaps, the plan's six assumptions, all still open, and each follow-up with its owner.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-24T05:07:00Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-24T05:07:00Z",
                "finished": "2026-12-24T05:44:16Z",
                "report": "The slice matches the landed code: its two ports, its seams and its tiers stand, the points it left open are settled, and one sentence of the phase design about due scans needs a dated note."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-24T05:44:16Z",
                "finished": "2026-12-24T06:02:34Z",
                "report": "The plan is drafted in seven stages: the values, the subscription store, the erasure with its report, the page helpers, the gate and smoke tests, the documents, and the proof."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-24T06:02:34Z",
                "finished": "2026-12-24T06:22:22Z",
                "report": "The plan matches the code and the phase design, and its code and tests pass as written; the check added a second concurrent case for erasure and corrected one test helper and a few sentences.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-24T06:22:22Z",
                "finished": "2026-12-24T06:28:14Z",
                "report": "consequences.md records the new public API, what the change touches, what the units and issues around it take from it, the known gaps, the plan's six assumptions, all still open, and each follow-up with its owner."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-24T06:28:14Z",
                "finished": "2026-12-24T06:29:18Z",
                "report": "The plan adds the subscription store and the one-step erasure with its report, in seven stages, and completes the contract suite."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-24T06:29:18Z",
          "ended": "2026-12-24T06:30:37Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-24T06:29:18Z"
          },
          "detail": "The plan adds the subscription store and the one-step erasure with its report, in seven stages, and completes the contract suite.",
          "branch": "feat/issue-71-subscriptions-and-erasure"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-24T06:30:37Z",
          "ended": "2026-12-24T06:47:09Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T06:46:37Z",
            "note": "s7 reported done; Quality Review next"
          },
          "detail": "`:bottools-core:check` passes: 626 tests in 88 classes, none failed or skipped (gating 49, component 463, deterministic 82, integration 15, nonfunctional 17). Each set's own task passes and holds the new classes. The generated POM and module metadata name no test fixtures and no test library. The umbrella's sources and javadoc jars and the aggregated API reference pass their checks. The API dump has 614 lines.",
          "stages": [
            {
              "id": "s1",
              "name": "Texts, times and values",
              "state": "done",
              "rows": [
                "subscription-store",
                "subscription-health",
                "due-reads",
                "abi-dump-and-version"
              ],
              "brief": "Stores cut a time and order texts in one way, and the values of a subscription check themselves when they are made",
              "kind": "work",
              "steps": [
                {
                  "id": "rules",
                  "name": "the text and time rules",
                  "state": "done",
                  "finished": "2026-12-24T06:32:03Z"
                },
                {
                  "id": "values",
                  "name": "the five value types",
                  "state": "done",
                  "finished": "2026-12-24T06:32:03Z"
                },
                {
                  "id": "checks",
                  "name": "their component and deterministic tests",
                  "state": "done",
                  "finished": "2026-12-24T06:33:47Z"
                }
              ],
              "started": "2026-12-24T06:30:37Z",
              "finished": "2026-12-24T06:33:47Z",
              "report": "Every store orders texts by their UTF-8 bytes and cuts a time to whole milliseconds through one definition each, and the five values of a subscription refuse a wrong text or count when they are made. The API dump grows from 499 to 562 lines with no line removed. `:bottools-core:check` passes."
            },
            {
              "id": "s2",
              "name": "Subscriptions",
              "state": "done",
              "rows": [
                "subscription-store",
                "subscription-health",
                "due-reads",
                "in-memory-storage",
                "contract-suite",
                "implementation-gate",
                "abi-dump-and-version"
              ],
              "brief": "The subscription store exists, and the in-memory store keeps its contract, on the caller's thread and on another",
              "kind": "work",
              "steps": [
                {
                  "id": "port",
                  "name": "SubscriptionStore, its dataset name and the comments that change",
                  "state": "done",
                  "finished": "2026-12-24T06:35:01Z"
                },
                {
                  "id": "memory",
                  "name": "SubscriptionRows and InMemoryStorage",
                  "state": "done",
                  "finished": "2026-12-24T06:35:35Z"
                },
                {
                  "id": "suite",
                  "name": "the shared support and SubscriptionStoreContract",
                  "state": "done",
                  "finished": "2026-12-24T06:37:08Z"
                },
                {
                  "id": "runs",
                  "name": "SuspendingStorage and the two runners",
                  "state": "done",
                  "finished": "2026-12-24T06:37:51Z"
                }
              ],
              "started": "2026-12-24T06:33:47Z",
              "finished": "2026-12-24T06:37:51Z",
              "report": "`SubscriptionStore` exists and `InMemoryStorage` implements it. The 39 cases of its contract pass over the in-memory store and over one that runs each call on another dispatcher. The API dump grows to 593 lines; the one changed line is the header of `InMemoryStorage`. `:bottools-core:check` passes."
            },
            {
              "id": "s3",
              "name": "Erasure",
              "state": "done",
              "rows": [
                "user-data-eraser",
                "erasure-report",
                "in-memory-storage",
                "contract-suite",
                "implementation-gate",
                "abi-dump-and-version"
              ],
              "brief": "All of a person's or a guild's data is removed in one step, and a report says what went",
              "kind": "work",
              "steps": [
                {
                  "id": "port",
                  "name": "ErasureReport and UserDataEraser",
                  "state": "done",
                  "finished": "2026-12-24T06:38:26Z"
                },
                {
                  "id": "memory",
                  "name": "InMemoryStorage as an eraser",
                  "state": "done",
                  "finished": "2026-12-24T06:38:44Z"
                },
                {
                  "id": "suite",
                  "name": "StorageUnderTest, UserDataEraserContract, SuspendingStorage and its two runners",
                  "state": "done",
                  "finished": "2026-12-24T06:39:31Z"
                },
                {
                  "id": "report",
                  "name": "the report's tests",
                  "state": "done",
                  "finished": "2026-12-24T06:40:24Z"
                }
              ],
              "started": "2026-12-24T06:37:51Z",
              "finished": "2026-12-24T06:40:24Z",
              "report": "`UserDataEraser` removes everything the stores hold of a person or a guild in one step, and `ErasureReport` counts what went. The 9 cases of its contract pass over the in-memory store and over one that runs each call on another dispatcher, so all six ports have a contract class that `InMemoryStorage` passes. The API dump grows to 614 lines. `:bottools-core:check` passes."
            },
            {
              "id": "s4",
              "name": "Page helpers",
              "state": "done",
              "rows": [
                "flow-page-helpers"
              ],
              "brief": "Every paged list can be read as a Flow of pages",
              "kind": "work",
              "steps": [
                {
                  "id": "helpers",
                  "name": "StoragePages.kt",
                  "state": "done",
                  "finished": "2026-12-24T06:41:35Z"
                },
                {
                  "id": "tests",
                  "name": "StoragePagesTest",
                  "state": "done",
                  "finished": "2026-12-24T06:42:24Z"
                }
              ],
              "started": "2026-12-24T06:40:24Z",
              "finished": "2026-12-24T06:42:24Z",
              "report": "`dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` read each paged list as a `Flow` of pages, and end on a short page or on a failure. The API dump stays at 614 lines, because the helpers are Experimental. `:bottools-core:check` passes."
            },
            {
              "id": "s5",
              "name": "Gate, smoke and load",
              "state": "done",
              "rows": [
                "implementation-gate",
                "in-memory-storage"
              ],
              "brief": "No port can lose its gate unnoticed, and the in-memory store holds up under threads and size",
              "kind": "work",
              "steps": [
                {
                  "id": "gate",
                  "name": "the gate test's list",
                  "state": "done",
                  "finished": "2026-12-24T06:42:46Z"
                },
                {
                  "id": "smoke",
                  "name": "the gating cases",
                  "state": "done",
                  "finished": "2026-12-24T06:44:17Z"
                },
                {
                  "id": "load",
                  "name": "the nonfunctional cases",
                  "state": "done",
                  "finished": "2026-12-24T06:44:39Z"
                }
              ],
              "started": "2026-12-24T06:42:24Z",
              "finished": "2026-12-24T06:44:39Z",
              "report": "The gate test reads all six ports, twelve new smoke cases cover the subscriptions, the erasure and the page helpers, and the load cases hold eight threads and a hundred times as many rows to the same bounds as before. No value and no failure shows a target, a cursor, an error or a reason. `:bottools-core:check` passes."
            },
            {
              "id": "s6",
              "name": "Documents and comments",
              "state": "done",
              "rows": [
                "readme-changelog",
                "suppress-reasons"
              ],
              "brief": "The repository's documents describe what was added, and the reason of each suppression stands in one place",
              "kind": "work",
              "steps": [
                {
                  "id": "documents",
                  "name": "README.md, CHANGELOG.md and CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-24T06:45:00Z"
                },
                {
                  "id": "comments",
                  "name": "the two reasons that move",
                  "state": "done",
                  "finished": "2026-12-24T06:45:08Z"
                }
              ],
              "started": "2026-12-24T06:44:39Z",
              "finished": "2026-12-24T06:45:08Z",
              "report": "The README, the changelog and the contributing guide describe the subscriptions, the erasure and the page helpers. The reason of each `@Suppress` in the main sources now stands directly above the annotation."
            },
            {
              "id": "s7",
              "name": "Proof",
              "state": "done",
              "rows": [
                "contract-suite",
                "abi-dump-and-version"
              ],
              "brief": "The module, what it publishes and the API reference pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core",
                  "state": "done",
                  "finished": "2026-12-24T06:45:43Z"
                },
                {
                  "id": "sets",
                  "name": "run each set's task",
                  "state": "done",
                  "finished": "2026-12-24T06:45:56Z"
                },
                {
                  "id": "publication",
                  "name": "read the generated POM and module metadata",
                  "state": "done",
                  "finished": "2026-12-24T06:46:04Z"
                },
                {
                  "id": "reference",
                  "name": "check the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-24T06:46:37Z"
                }
              ],
              "started": "2026-12-24T06:45:08Z",
              "finished": "2026-12-24T06:46:37Z",
              "report": "`:bottools-core:check` passes: 626 tests in 88 classes, none failed or skipped (gating 49, component 463, deterministic 82, integration 15, nonfunctional 17). Each set's own task passes and holds the new classes. The generated POM and module metadata name no test fixtures and no test library. The umbrella's sources and javadoc jars and the aggregated API reference pass their checks. The API dump has 614 lines.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-24T06:47:09Z",
          "ended": "2026-12-24T06:53:40Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T06:47:09Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T06:53:40Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/ca070e8d/tests/index.html",
              "note": "No fault in the code. Asked for: three more cases in the gating set, for the order of texts by their UTF-8 bytes, for a paused subscription that stays paused whatever is recorded for it, and for the cut of a stored time to its millisecond; and a load case that also times the pages read after a position, not only the first page of a scan."
            }
          ]
        },
        {
          "since": "2026-12-24T06:54:42Z",
          "ended": "2026-12-24T07:01:19Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T06:54:42Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T07:01:19Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/949b5d33/tests/index.html",
              "note": "No fault in the code. Asked for: the load case also times the pages read after a position that stands deep in the data, for the two subscription reads, due and by guild, and for the two entry scans, by plugin and by guild."
            }
          ]
        },
        {
          "since": "2026-12-24T07:05:57Z",
          "ended": "2026-12-24T07:13:33Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T07:05:57Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T07:13:33Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/dda89436/tests/index.html",
              "note": "No fault in the code. Asked for: cases for the page helpers, on a collection that throws and on one that is buffered; and a case on the cost of a due read behind paused rows."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-24T06:53:40Z",
          "ended": "2026-12-24T06:54:42Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T06:54:42Z",
            "note": "fixes"
          },
          "detail": "Three gating cases and the timing of continuation pages are added; the module's checks pass with 629 tests and no code changed.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-24T06:54:42Z",
                "report": "Three gating cases and the timing of continuation pages are added; the module's checks pass with 629 tests and no code changed."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-24T06:54:42Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T06:53:40Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/ca070e8d/tests/index.html",
              "note": "No fault in the code. Asked for: three more cases in the gating set, for the order of texts by their UTF-8 bytes, for a paused subscription that stays paused whatever is recorded for it, and for the cut of a stored time to its millisecond; and a load case that also times the pages read after a position, not only the first page of a scan."
            }
          ]
        },
        {
          "since": "2026-12-24T07:01:19Z",
          "ended": "2026-12-24T07:05:57Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T07:05:57Z",
            "note": "fixes"
          },
          "detail": "A load case now times pages deep in the data for all four paged reads and fails when a read walks from the head; the module's checks pass with 630 tests and no code changed.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-24T07:05:57Z",
                "report": "A load case now times pages deep in the data for all four paged reads and fails when a read walks from the head; the module's checks pass with 630 tests and no code changed."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-24T07:05:57Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T07:01:19Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/949b5d33/tests/index.html",
              "note": "No fault in the code. Asked for: the load case also times the pages read after a position that stands deep in the data, for the two subscription reads, due and by guild, and for the two entry scans, by plugin and by guild."
            }
          ]
        },
        {
          "since": "2026-12-24T14:13:14Z",
          "ended": "2026-12-24T14:16:28Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T14:16:28Z",
            "note": "fixes"
          },
          "detail": "The three cases the third quality pass asked for are added: a throwing and a buffered page collection and the cost of a due read behind paused rows. The module's checks pass with 633 tests, no code changed, and the run goes on without a further pass as decided.",
          "remediation": {
            "pass": 3,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "finished": "2026-12-24T14:16:28Z",
                "report": "The three cases the third quality pass asked for are added: a throwing and a buffered page collection and the cost of a due read behind paused rows. The module's checks pass with 633 tests, no code changed, and the run goes on without a further pass as decided."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T07:13:33Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/dda89436/tests/index.html",
              "note": "No fault in the code. Asked for: cases for the page helpers, on a collection that throws and on one that is buffered; and a case on the cost of a due read behind paused rows."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-24T14:16:28Z",
          "ended": "2026-12-24T15:21:41Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-24T15:19:54Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-24T14:16:28Z",
                "finished": "2026-12-24T14:31:34Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-24T14:31:34Z",
                "finished": "2026-12-24T14:46:45Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-24T14:46:45Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-24T14:46:45Z",
                "finished": "2026-12-24T15:03:04Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-24T15:03:04Z",
                "finished": "2026-12-24T15:03:04Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-24T15:03:04Z",
                "finished": "2026-12-24T15:10:28Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-24T15:10:28Z",
                "finished": "2026-12-24T15:19:54Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-24T15:21:41Z",
          "ended": "2026-12-24T15:22:32Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-24T15:21:41Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-24T15:22:32Z",
          "ended": "2026-12-24T15:39:37Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-24T15:35:38Z"
          },
          "detail": "Landed in PR #90."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-24",
        "at": "2026-12-24T06:53:40Z",
        "findings": {
          "test": 4,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 4
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/ca070e8d/tests/index.html",
        "note": "No fault in the code. Asked for: three more cases in the gating set, for the order of texts by their UTF-8 bytes, for a paused subscription that stays paused whatever is recorded for it, and for the cut of a stored time to its millisecond; and a load case that also times the pages read after a position, not only the first page of a scan."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-24",
        "at": "2026-12-24T07:01:19Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 2
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/949b5d33/tests/index.html",
        "note": "No fault in the code. Asked for: the load case also times the pages read after a position that stands deep in the data, for the two subscription reads, due and by guild, and for the two entry scans, by plugin and by guild."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-24",
        "at": "2026-12-24T07:13:33Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 2
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/dda89436/tests/index.html",
        "note": "No fault in the code. Asked for: cases for the page helpers, on a collection that throws and on one that is buffered; and a case on the cost of a due read behind paused rows."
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
        "since": "2026-12-24T04:24:52Z",
        "ended": "2026-12-24T04:27:41Z",
        "by": "halted"
      },
      {
        "step": "interview",
        "since": "2026-12-24T04:52:04Z",
        "ended": "2026-12-24T05:06:23Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-24T07:13:33Z",
        "ended": "2026-12-24T14:13:14Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "remediation",
        "text": "The third quality pass still asks for three test cases, with no fault in the code. What should happen next?",
        "options": [
          "Add the cases and go on once they pass",
          "Add the cases and run a fourth quality pass",
          "Go on without them",
          "Stop the run here"
        ],
        "answer": null,
        "asked": "2026-12-24T07:13:33Z",
        "answered": "2026-12-24T14:13:14Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-24T14:16:28Z",
          "finished": "2026-12-24T14:31:34Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-24T14:31:34Z",
          "finished": "2026-12-24T14:46:45Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-24T14:46:45Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-24T14:46:45Z",
          "finished": "2026-12-24T15:03:04Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-24T15:03:04Z",
          "finished": "2026-12-24T15:03:04Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-24T15:03:04Z",
          "finished": "2026-12-24T15:10:28Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-24T15:10:28Z",
          "finished": "2026-12-24T15:19:54Z"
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
      "note": "written on this board at sized from #4's research summary (storage ports and `InMemoryStorage`; the implementation opt-in; the contract suite), its findings behind them and architecture §2.1, with this unit's row in §13.1, and from the code at the baseline, which holds the keyed stores of #69"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.6 to §7.8, its non-goals (§4), stability tiers (§10) and alternatives (§12), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-24",
      "ref": "plan.md",
      "note": "seven stages, from the shared rules and the values to a last one that proves the module, what it publishes and the API reference, with the consequences; the plan adds the options it weighed on the starting cursor, a change to a missing row, the next poll time after a resume, the last error, the order of a key, a total in the report and the place of a `@Suppress` reason, and the phase design carries a dated note on the points this unit settles"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-24",
      "ref": "PR #90",
      "note": "merged as 8224a77"
    }
  ],
  "trail": [
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (which earlier follow-ups fall inside this run)"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (answers to four questions about the subscription store and the page helpers)"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The slice matches the landed code: its two ports, its seams and its tiers stand, the points it left open are settled, and one sentence of the phase design about due scans needs a dated note."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in seven stages: the values, the subscription store, the erasure with its report, the page helpers, the gate and smoke tests, the documents, and the proof."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan matches the code and the phase design, and its code and tests pass as written; the check added a second concurrent case for erasure and corrected one test helper and a few sentences."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records the new public API, what the change touches, what the units and issues around it take from it, the known gaps, the plan's six assumptions, all still open, and each follow-up with its owner."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Branch `feat/issue-71-subscriptions-and-erasure` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s1 done; s2 current: Subscriptions"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s2 done; s3 current: Erasure"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s3 done; s4 current: Page helpers"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s4 done; s5 current: Gate, smoke and load"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s5 done; s6 current: Documents and comments"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s6 done; s7 current: Proof"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: changes requested, 4 findings (4 other; 4 test)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction: fixes"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: changes requested, 2 findings (2 other; 2 test)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction of Quality Review 2: fixes"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 3: changes requested, 2 findings (2 other; 2 test)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Halted at Correction: waiting on you (what to do with the two test gaps left after the third quality pass)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction of Quality Review 3: fixes"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Landed in PR #90, merge 8224a77",
      "ref": "PR #90"
    }
  ],
  "rows": [
    {
      "id": "subscription-store",
      "group": "Code",
      "name": "`SubscriptionStore`, what a bot polls for a channel",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing records which channel follows which source. The earlier code keeps one matches channel per guild and game in the guild's file, so a second channel, or a source that is no game, has no place. The kind's name has landed, but no store takes it.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/GameStatsCommand.kt:87` — the one channel that a guild's matches go to",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SubscriptionKind.kt:29` — the kind's name, so far with no store that takes it",
          "`../architecture.md:570` — the port's key and its operations"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "one-store-by-kind",
          "name": "One port keyed by guild, channel, kind and target, with the person a row is about stored apart as its subject",
          "verdict": "accepted",
          "why": "Match posts, game news and feeds share one shape, so one store serves all three. Subscribing keeps a row that is already there and returns it. The target is bounded text the store gives no meaning to, and erasure deletes by subject, whatever the kind.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "store-per-feature",
          "name": "A tracking table and separate storage for feeds",
          "verdict": "declined",
          "why": "Three features would each keep the same row, and an erasure would have to reach each of them.",
          "source": "../../architecture.md §13",
          "link": "../../architecture.md#13-alternatives-considered"
        },
        {
          "id": "kinds-in-core",
          "name": "A closed list of kinds in core",
          "verdict": "declined",
          "why": "The list grows with every module, and core cannot name another module's games.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "person-in-the-target",
          "name": "The person kept inside the target or the kind",
          "verdict": "declined",
          "why": "An erasure would need to know how every kind writes its target, and a plugin that is no longer installed would leave rows nobody can erase.",
          "source": "../research/storage-port-shapes.md §5",
          "link": "../research/storage-port-shapes.md#5-pitfalls-and-regrets"
        },
        {
          "id": "nullable-subject",
          "name": "`UserId?`, or an id of 0, for a row about nobody",
          "verdict": "declined",
          "why": "The stored column holds exactly two cases, nobody or one person, so a closed type of two cases says it.",
          "source": "../research/storage-port-shapes.md §6.4",
          "link": "../research/storage-port-shapes.md#64-subscription-kinds-keys-and-the-user-a-row-is-about"
        },
        {
          "id": "subscribe-overwrites",
          "name": "A `subscribe` that writes over the row that is there",
          "verdict": "declined",
          "why": "A second run of the importer would reset a live row's cursor and health.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "cursor-always-empty",
          "name": "A new row that always starts from an empty cursor",
          "verdict": "declined",
          "why": "An import of earlier data has to say how far the earlier bot came. The cursor given is stored for a new row only, so a second import resets nothing.",
          "source": "plan.md §1, §5.4",
          "link": "plan.md#54-transitions"
        },
        {
          "id": "change-creates-the-row",
          "name": "A change to a row that is not there creates it",
          "verdict": "declined",
          "why": "A poll that was under way would bring back a row that was removed or erased meanwhile.",
          "source": "plan.md §1",
          "link": "plan.md#1-requirements"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One subscription is stored under its guild, channel, kind and target.",
            "ref": "plan.md#53-the-values",
            "excerpt": {
              "ref": "plan.md#53-the-values",
              "heading": "5.3 The values",
              "paragraph": "The value types are final classes with written-out `equals`, `hashCode` and `toString`, never `data class`es, so each can gain a property in a feature release. They hold only `val`s, and equality is by every property.",
              "hash": "19d8ec27d1fc"
            }
          },
          {
            "text": "The person a row is about is stored apart from the key, as its subject.",
            "ref": "plan.md#53-the-values",
            "excerpt": {
              "ref": "plan.md#53-the-values",
              "heading": "5.3 The values",
              "paragraph": "The value types are final classes with written-out `equals`, `hashCode` and `toString`, never `data class`es, so each can gain a property in a feature release. They hold only `val`s, and equality is by every property.",
              "hash": "19d8ec27d1fc"
            }
          },
          {
            "text": "Subscribing again returns the row that is there and changes nothing of it.",
            "ref": "plan.md#54-transitions",
            "excerpt": {
              "ref": "plan.md#54-transitions",
              "heading": "5.4 Transitions",
              "paragraph": "A row changes only through named operations. Each is one step, and the subject never changes.",
              "hash": "851127dd7aaa"
            }
          },
          {
            "text": "A new row starts from the cursor it is given, empty unless one is given.",
            "ref": "plan.md#54-transitions",
            "excerpt": {
              "ref": "plan.md#54-transitions",
              "heading": "5.4 Transitions",
              "paragraph": "A row changes only through named operations. Each is one step, and the subject never changes.",
              "hash": "851127dd7aaa"
            }
          },
          {
            "text": "A change to a row that is not there is NotFound of core.subscriptions and creates none.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "13a9d11611e5"
            }
          },
          {
            "text": "A target has 1 to 2048 characters, counted as Unicode code points.",
            "ref": "plan.md#52-one-text-rule-one-order-one-time-rule",
            "excerpt": {
              "ref": "plan.md#52-one-text-rule-one-order-one-time-rule",
              "heading": "5.2 One text rule, one order, one time rule",
              "paragraph": "Each of the three has one definition, which every store in this package uses.",
              "hash": "284830e6c8ad"
            }
          }
        ],
        "defense": "Match posts, game news and feeds follow a source in the same way, so one store serves all three. The person stands apart from the key because an erasure finds rows by the person and never reads a target. Subscribing keeps what is there, so an import can run twice, and a change never makes a row, so a poll under way cannot bring back erased data.",
        "steps": [
          {
            "id": "s1.rules",
            "what": "Give the check of a key's text a bound of its own for a target, 2048 characters, beside the 256 of every other key.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-storedtextkt-recordedtimekt-and-kvposition"
          },
          {
            "id": "s1.values",
            "what": "Add `SubscriptionKey`, `SubscriptionSubject` and `Subscription`, final types that check their own texts and print none of them.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionKey.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionSubject.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/Subscription.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-the-five-value-types"
          },
          {
            "id": "s2.port",
            "what": "Add `SubscriptionStore` and the dataset name `core.subscriptions`, and correct the two sentences in the comments of `StorageException` that the new store makes untrue.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionStore.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DataSetName.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StorageException.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-subscriptionstorekt-datasetnamekt-and-pluginkvstorekt"
          }
        ],
        "tests": [
          "component — `SubscriptionStoreContract` (new, in the test fixtures): subscribing, reading, removing, and a change to a row that is not there",
          "component — `StoredValuesTest` (amended): the bound of a target, equality by every property, and no text of a row in its printed form",
          "deterministic — `StoredTextDeterministicTest` and `StorageNamesDeterministicTest` (amended): the bound counted in code points, and the dataset's name"
        ],
        "risks": [
          "`subscribe` for a row that is there ignores its arguments, the person included, so a caller compares what comes back",
          "A person named only in a target is not found by an erasure",
          "The bound of 2048 can be raised in a later release and never lowered"
        ],
        "source": "plan.md §5.2 to §5.4, §6.1 to §6.3, §8.2, §9",
        "link": "plan.md#53-the-values"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`SubscriptionStore` was built over `SubscriptionKey`, which holds the guild, the channel, the kind and the target. One target under each guild, channel and kind was stored as a subscription of its own.",
            "state": "as-planned"
          },
          {
            "text": "The person was stored in the row as its `SubscriptionSubject`, `Nobody` or a `User`, outside the key. No later call changes it.",
            "state": "as-planned"
          },
          {
            "text": "`subscribe` was built to return the row that is there, whatever the other arguments are. A test gives it another person, time and cursor for a paused row, and nothing of the row changes.",
            "state": "as-planned"
          },
          {
            "text": "`subscribe` was given a `cursor` that is the empty text unless the caller passes one, and a new row starts from it.",
            "state": "as-planned"
          },
          {
            "text": "`recordSuccess`, `recordFailure`, `pause` and `resume` were built to return `NotFound` of `core.subscriptions` for a row that is not there, and a read after each still finds none.",
            "state": "as-planned"
          },
          {
            "text": "A target of no characters or of more than 2048 was refused as the key was made. The longest one, 2048 characters of two UTF-16 units each, was stored and returned as it was given.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionStore.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionKey.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionSubject.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/Subscription.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DataSetName.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/SubscriptionStoreContract.kt"
        ],
        "changes": [
          {
            "what": "The KDoc of `StoredTextDeterministicTest` names the order of texts, which the plan gives no text for.",
            "why": "The class gained cases that its KDoc did not cover.",
            "when": "recorded at stage s6, Documents and comments",
            "ref": "final-implementation.md#some-tests-are-arranged-and-described-otherwise"
          },
          {
            "what": "The KDoc of each of the six ports also says where the work of a call runs: that is the implementation's choice, and the caller resumes in its own coroutine context. For it `AccountLinkStore.kt`, `GuildSettingStore.kt` and `JobStateStore.kt` change too, by their KDoc alone, so nine landed main files change and not six. `AccountLinkStore` also says that a linked account can identify a person and that nothing there encrypts it.",
            "why": "A consumer reads the API reference without the plan, so what a caller relies on stands there.",
            "when": "at the Document step, as the documentation was reconciled",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          },
          {
            "what": "The KDoc of `SubscriptionSubject` says what an erasure of the person does, where the plan's text says where the subject is stored. The operations of `SubscriptionStore` stand in three regions, and `StoredText` has a line comment that its listing lacks.",
            "why": "A KDoc states what a type guarantees, and stays true when the way the rows are kept changes.",
            "when": "at the Document step, as the documentation was reconciled",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          }
        ]
      }
    },
    {
      "id": "subscription-health",
      "group": "Code",
      "name": "`Subscription`, its cursor and its health",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing keeps how far a poll came or whether it still works. The earlier code stores the last value it saw and nothing else: no time of a poll, no count of failures and no way to pause a source.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/GameStatsCommand.kt:84` — the last match seen, the one thing kept about a poll",
          "`legacy/src/main/kotlin/bottools/services/CheckValueService.kt:43` — the loop of an earlier service, which sleeps, checks again and records nothing about a failure",
          "`../architecture.md:614` — the cursor and the health each row stores"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "named-transitions",
          "name": "Health stored with the row and changed by named transitions: `recordSuccess`, `recordFailure`, `pause` and `resume`",
          "verdict": "accepted",
          "why": "Each is one unit of work. `recordFailure` counts the failure, pauses the row when the count reaches the caller's threshold and returns the updated row, so the caller needs no second read.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "subscription-update",
          "name": "A general `update` on a subscription",
          "verdict": "declined",
          "why": "The transitions are known, and a named one says what happened.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "nullable-times",
          "name": "`Instant?` for a poll that has not happened yet",
          "verdict": "declined",
          "why": "Absence is a case of its own, which `RecordedTime` already says for the job states.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "data-class",
          "name": "`Subscription` as a `data class`",
          "verdict": "declined",
          "why": "A final plain class can gain a property in a feature release.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "stored-next-poll-stays",
          "name": "A `resume` that keeps the stored next poll time, or always polls at once",
          "verdict": "declined",
          "why": "The time stored before a pause may be long past. Whoever resumes a row knows when it should be polled next, and says so.",
          "source": "plan.md §1, §5.4",
          "link": "plan.md#54-transitions"
        },
        {
          "id": "error-kept-after-success",
          "name": "The last error kept until the next failure",
          "verdict": "declined",
          "why": "A subscription that works again would still show an error. A success and a resume clear it.",
          "source": "plan.md §1, §5.4",
          "link": "plan.md#54-transitions"
        },
        {
          "id": "next-poll-may-be-absent",
          "name": "The next poll time as a `RecordedTime`, which may be absent",
          "verdict": "declined",
          "why": "Every row has a next poll time from the start, so it is a plain `Instant`.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-values"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A row keeps its last poll, its last success, its next poll, its failures in a row, its last error and whether it is paused.",
            "ref": "plan.md#53-the-values",
            "excerpt": {
              "ref": "plan.md#53-the-values",
              "heading": "5.3 The values",
              "paragraph": "The value types are final classes with written-out `equals`, `hashCode` and `toString`, never `data class`es, so each can gain a property in a feature release. They hold only `val`s, and equality is by every property.",
              "hash": "19d8ec27d1fc"
            }
          },
          {
            "text": "Recording a failure counts it and pauses the row at the threshold in one step.",
            "ref": "plan.md#54-transitions",
            "excerpt": {
              "ref": "plan.md#54-transitions",
              "heading": "5.4 Transitions",
              "paragraph": "A row changes only through named operations. Each is one step, and the subject never changes.",
              "hash": "851127dd7aaa"
            }
          },
          {
            "text": "Only resume ends a pause.",
            "ref": "plan.md#54-transitions",
            "excerpt": {
              "ref": "plan.md#54-transitions",
              "heading": "5.4 Transitions",
              "paragraph": "A row changes only through named operations. Each is one step, and the subject never changes.",
              "hash": "851127dd7aaa"
            }
          },
          {
            "text": "resume takes the time of the next poll.",
            "ref": "plan.md#54-transitions",
            "excerpt": {
              "ref": "plan.md#54-transitions",
              "heading": "5.4 Transitions",
              "paragraph": "A row changes only through named operations. Each is one step, and the subject never changes.",
              "hash": "851127dd7aaa"
            }
          },
          {
            "text": "A recorded success and a resume clear the last error.",
            "ref": "plan.md#54-transitions",
            "excerpt": {
              "ref": "plan.md#54-transitions",
              "heading": "5.4 Transitions",
              "paragraph": "A row changes only through named operations. Each is one step, and the subject never changes.",
              "hash": "851127dd7aaa"
            }
          },
          {
            "text": "A pause keeps its reason as the last error.",
            "ref": "plan.md#54-transitions",
            "excerpt": {
              "ref": "plan.md#54-transitions",
              "heading": "5.4 Transitions",
              "paragraph": "A row changes only through named operations. Each is one step, and the subject never changes.",
              "hash": "851127dd7aaa"
            }
          }
        ],
        "defense": "Each named change is one step, so no other call sees a row that has reached its threshold and is not paused. `recordFailure` returns the updated row, which shows the first failure and the pause without a second read. A pause ends only when someone resumes the row, and a poll already under way cannot undo it.",
        "steps": [
          {
            "id": "s1.values",
            "what": "Add `SubscriptionHealth`, which holds a row's times, its count of failures, its last error and its pause, and cut its next poll time to whole milliseconds.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionHealth.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/RecordedTime.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-the-five-value-types"
          },
          {
            "id": "s2.memory",
            "what": "Make each transition one step of `InMemoryStorage`, with its arguments checked before the row is looked up.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-inmemorystoragekt"
          },
          {
            "id": "s2.suite",
            "what": "State each transition as a case of the suite: what it changes, what it leaves, and what it refuses.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/SubscriptionStoreContract.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          }
        ],
        "tests": [
          "component — `SubscriptionStoreContract` (new, in the test fixtures): every transition, a pause at the threshold and past it, and failures recorded at once",
          "component — `StoredValuesTest` (amended): the count is never negative and the next poll time holds whole milliseconds",
          "deterministic — `RecordedTimeDeterministicTest` (amended): how a time before the epoch is cut"
        ],
        "risks": [
          "A poll under way while its row is paused leaves it paused, but clears or replaces the reason",
          "An error text is stored as given, so a caller passes one without a secret",
          "An ignored `Result` is not flagged by the compiler, so a recording that failed can pass unnoticed"
        ],
        "source": "plan.md §5.3, §5.4, §6.2, §6.5, §8.2, §9",
        "link": "plan.md#54-transitions"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`SubscriptionHealth` was built with the six: the last poll, the last success, the next poll, the failures in a row, the last error and whether the row is paused. It refuses a negative count, and each time is kept in whole milliseconds.",
            "state": "as-planned"
          },
          {
            "text": "`recordFailure` was built to count the failure and pause the row at `pauseAfter`, or past it, in one step, and to return the updated row. Failures recorded at once were each counted, and each call returned its own count.",
            "state": "as-planned"
          },
          {
            "text": "`resume` was made the one call that ends a pause: a success or a failure recorded for a paused row left it paused.",
            "state": "as-planned"
          },
          {
            "text": "`resume` was given the time of the next poll as `nextPollAt`, and it sets the count of failures back to 0.",
            "state": "as-planned"
          },
          {
            "text": "`recordSuccess` and `resume` were built to leave the last error empty, `recordSuccess` on a paused row too.",
            "state": "as-planned"
          },
          {
            "text": "`pause` was built to store its reason as the last error and to change nothing else but the pause. Pausing again replaces the reason.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionHealth.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionStore.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/RecordedTime.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/SubscriptionStoreContract.kt"
        ],
        "changes": [
          {
            "what": "The KDoc of `RecordedTimeDeterministicTest` names the time before the epoch, which the plan gives no text for.",
            "why": "The class gained cases that its KDoc did not cover.",
            "when": "recorded at stage s6, Documents and comments",
            "ref": "final-implementation.md#some-tests-are-arranged-and-described-otherwise"
          },
          {
            "what": "The gating set also checks that a paused subscription stays paused and listed whatever is recorded for it, and that a stored time holds the whole millisecond it is in.",
            "why": "The smoke set then holds the pause and the cut of a time by itself.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-three-more-cases"
          }
        ]
      }
    },
    {
      "id": "due-reads",
      "group": "Code",
      "name": "Due reads and `DuePosition`",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing says which subscriptions are due. A due read differs from the paged reads that have landed, because the caller's own work changes the list: each row it records leaves the due set while the scan goes on.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt:133` — the paged reads that exist, each in key order",
          "`../research/storage-port-shapes.md:65` — paging by offset skips rows when the scan itself changes the filter",
          "`../architecture.md:589` — the order of a due read, and why"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "most-overdue-first",
          "name": "The most overdue first, by a stored next poll time and then the key, paged from a `DuePosition`",
          "verdict": "accepted",
          "why": "A row recorded during a scan leaves the due set without moving the others, and a round cut short by a rate limit starves nobody. Paused rows are left out. The position is built from the last row received, so it needs no encoding.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports",
          "signature": "subscriptionsDue(kind, now, after: DuePosition?, limit): Result<List<Subscription>>"
        },
        {
          "id": "key-order",
          "name": "Due reads in key order",
          "verdict": "declined",
          "why": "A round that ends early on a rate limit starves the rows that sort last.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "offset",
          "name": "An offset and a limit",
          "verdict": "declined",
          "why": "A recorded row leaves the due set, so the next page would skip rows that were never read.",
          "source": "../research/storage-port-shapes.md §5",
          "link": "../research/storage-port-shapes.md#5-pitfalls-and-regrets"
        },
        {
          "id": "due-time-alone",
          "name": "The due time alone as the position",
          "verdict": "declined",
          "why": "Equal due times are common, since the followers of one account are recorded with one next poll time. The key has to break the tie.",
          "source": "../research/storage-port-shapes.md §5",
          "link": "../research/storage-port-shapes.md#5-pitfalls-and-regrets"
        },
        {
          "id": "page-type-or-token",
          "name": "A page type or an opaque continuation token",
          "verdict": "declined",
          "why": "A position built from the last element needs no encoding and survives a restart.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "due-from-last-poll",
          "name": "Due worked out from the last poll, with no stored next poll time",
          "verdict": "declined",
          "why": "The store is given only the present time, so it can decide what is due only from a time the caller stored.",
          "source": "../research/storage-port-shapes.md §6.4",
          "link": "../research/storage-port-shapes.md#64-subscription-kinds-keys-and-the-user-a-row-is-about"
        },
        {
          "id": "key-with-one-order",
          "name": "One natural order on `SubscriptionKey`",
          "verdict": "declined",
          "why": "The due read and a guild's list order the parts of a key in two different ways.",
          "source": "consequences.md §2.3",
          "link": "consequences.md#23-documents-and-boards"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A due read returns the rows of one kind that are due and not paused, the most overdue first.",
            "ref": "plan.md#55-order-and-pages",
            "excerpt": {
              "ref": "plan.md#55-order-and-pages",
              "heading": "5.5 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, times by their milliseconds, kinds and targets by their UTF-8 bytes. · `limit` runs from 1 to `MAX_PAGE_LIMIT`. `after` is exclusive, its row may be gone meanwhile, and it is usable after a restart. A position of another guild in a guild's list, or of another kind in a due read, is refused with `IllegalArgumentException`. · A page shorter than `limit` is the last, and a full page may be the last too. · A subscription made during a scan is met when it comes after the position. Each page is one step; a scan is no snapshot. · A guild's list is ordered by …",
              "hash": "4253c82e62ff"
            }
          },
          {
            "text": "Rows due at the same time come by guild, channel and target.",
            "ref": "plan.md#55-order-and-pages",
            "excerpt": {
              "ref": "plan.md#55-order-and-pages",
              "heading": "5.5 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, times by their milliseconds, kinds and targets by their UTF-8 bytes. · `limit` runs from 1 to `MAX_PAGE_LIMIT`. `after` is exclusive, its row may be gone meanwhile, and it is usable after a restart. A position of another guild in a guild's list, or of another kind in a due read, is refused with `IllegalArgumentException`. · A page shorter than `limit` is the last, and a full page may be the last too. · A subscription made during a scan is met when it comes after the position. Each page is one step; a scan is no snapshot. · A guild's list is ordered by …",
              "hash": "4253c82e62ff"
            }
          },
          {
            "text": "A page goes on after the position of the last row received, so recording rows during a scan skips none.",
            "ref": "plan.md#55-order-and-pages",
            "excerpt": {
              "ref": "plan.md#55-order-and-pages",
              "heading": "5.5 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, times by their milliseconds, kinds and targets by their UTF-8 bytes. · `limit` runs from 1 to `MAX_PAGE_LIMIT`. `after` is exclusive, its row may be gone meanwhile, and it is usable after a restart. A position of another guild in a guild's list, or of another kind in a due read, is refused with `IllegalArgumentException`. · A page shorter than `limit` is the last, and a full page may be the last too. · A subscription made during a scan is met when it comes after the position. Each page is one step; a scan is no snapshot. · A guild's list is ordered by …",
              "hash": "4253c82e62ff"
            }
          },
          {
            "text": "A guild's list includes its paused rows, by channel, kind and target.",
            "ref": "plan.md#55-order-and-pages",
            "excerpt": {
              "ref": "plan.md#55-order-and-pages",
              "heading": "5.5 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, times by their milliseconds, kinds and targets by their UTF-8 bytes. · `limit` runs from 1 to `MAX_PAGE_LIMIT`. `after` is exclusive, its row may be gone meanwhile, and it is usable after a restart. A position of another guild in a guild's list, or of another kind in a due read, is refused with `IllegalArgumentException`. · A page shorter than `limit` is the last, and a full page may be the last too. · A subscription made during a scan is met when it comes after the position. Each page is one step; a scan is no snapshot. · A guild's list is ordered by …",
              "hash": "4253c82e62ff"
            }
          }
        ],
        "defense": "A round of polls is often cut short by a rate limit, so the row that waited longest comes first. Recording a row takes it out of the due rows, and a position built from the last row received skips none of the others. A row recorded as due already is met again in the same scan, and the contract says so.",
        "steps": [
          {
            "id": "s1.rules",
            "what": "Give the order of texts one definition, by their UTF-8 bytes, and use it for a plugin's entries too.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-storedtextkt-recordedtimekt-and-kvposition"
          },
          {
            "id": "s1.values",
            "what": "Add `DuePosition`, the next poll time and the key of a row, and give each row its own.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DuePosition.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/Subscription.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-the-five-value-types"
          },
          {
            "id": "s2.port",
            "what": "Add the due read and a guild's list to the store, each with a limit and a position to go on from.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionStore.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-subscriptionstorekt-datasetnamekt-and-pluginkvstorekt"
          },
          {
            "id": "s2.memory",
            "what": "Keep the rows that are not paused sorted by kind in the due order, and every row sorted by guild.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionRows.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-subscriptionrowskt"
          }
        ],
        "tests": [
          "component — `SubscriptionStoreContract` (new, in the test fixtures): both orders, every page size, a scan that records as it goes, and the refused limits and positions",
          "deterministic — `StoredTextDeterministicTest` (amended): the order of texts by their bytes",
          "nonfunctional — `InMemoryStorageNonFunctionalTest` (amended): a page costs the same however many rows come after it"
        ],
        "risks": [
          "A position taken from a row read again after its recording skips rows: it is taken from the page as it came",
          "Each page is one step and a scan is no snapshot, so a row made during a scan is met only when it comes after the position",
          "That SQLite can keep both orders rests on its sources, not on a run; the SQLite storage (#6) settles it"
        ],
        "source": "plan.md §5.2, §5.5, §6.1 to §6.5, §8.2, §9",
        "link": "plan.md#55-order-and-pages"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`subscriptionsDue` was built to return the rows of one kind that are not paused and whose next poll time is at or before `now`, the most overdue first.",
            "state": "as-planned"
          },
          {
            "text": "Rows due at the same time were ordered by guild and channel, each by its id, and then by target, in the order of its UTF-8 bytes.",
            "state": "as-planned"
          },
          {
            "text": "A page was built to go on after a `DuePosition`, the next poll time and the key of the last row received. A scan that recorded each row as it went met every row once, and one went on after a row that was gone. A position of another kind is refused.",
            "state": "as-planned"
          },
          {
            "text": "`subscriptionsOf` was built to list a guild's rows by channel, kind and target, the paused ones included. A position of another guild is refused.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionStore.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DuePosition.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionRows.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/SubscriptionStoreContract.kt"
        ],
        "changes": [
          {
            "what": "In `StoredValuesTest`, the region of the recorded times is named \"Stored times and positions\".",
            "why": "Each region holds the cases of one behaviour, as in the other classes of the set. The cases are the plan's.",
            "when": "recorded at stage s6, Documents and comments",
            "ref": "final-implementation.md#some-tests-are-arranged-and-described-otherwise"
          },
          {
            "what": "The gating set also checks that entries and subscriptions are listed by the UTF-8 bytes of their texts, in a guild's list and in a due read, and the load case also times a due page and a guild's page read after a position.",
            "why": "The smoke set then holds the order of texts by itself, and the load case holds the cost of the later pages of a scan and not only of the first.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-three-more-cases"
          },
          {
            "what": "The load tests were given a case that also times a page of due subscriptions and one of a guild's subscriptions after a position deep in the data: with 100,000 rows before it, a page has to stay within ten times its cost with 1,000.",
            "why": "A read that walks from the first row up to its position is found only by a page that lies deep in the data.",
            "when": "at the Correction of Quality Review 2",
            "ref": "final-implementation.md#the-cost-of-a-page-is-measured-deep-in-the-data-and-beside-paused-subscriptions-too"
          },
          {
            "what": "The load tests were given a case on the paused subscriptions a due read leaves out: with 100,000 of them that would come before its page, the page has to stay within ten times its cost with 1,000.",
            "why": "A read that kept paused rows in the due order and skipped them would grow slower with each one. Tried so, the case fails at 375 times the cost.",
            "when": "at the Correction of Quality Review 3",
            "ref": "final-implementation.md#the-cost-of-a-page-is-measured-deep-in-the-data-and-beside-paused-subscriptions-too"
          }
        ]
      }
    },
    {
      "id": "user-data-eraser",
      "group": "Code",
      "name": "`UserDataEraser`, a person's or a guild's data erased in one step",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "A person's data cannot be erased in one step. Each store that has landed removes one entry per call, so a delete-my-data command would have to list and remove entry by entry, and a reader could see the data half gone.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt:97` — a removal takes one key",
          "`../../architecture.md:1357` — the delete-my-data flow, which calls one atomic erasure",
          "`../architecture.md:574` — the port and its two operations"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "one-atomic-erasure",
          "name": "A port of its own with `eraseUser` and `eraseGuild`, each one atomic operation across every store",
          "verdict": "accepted",
          "why": "A reader sees all of the data or none of it, and no store can be forgotten. A bot calls `eraseGuild` when it leaves a guild and is set to erase then.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "erase-store-by-store",
          "name": "An erasure made of one call per store",
          "verdict": "declined",
          "why": "Another call could read or write between two of them, so the erasure would not be one step.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An erasure is one step over every store of the same storage.",
            "ref": "plan.md#56-erasure",
            "excerpt": {
              "ref": "plan.md#56-erasure",
              "heading": "5.6 Erasure",
              "paragraph": "`eraseUser` and `eraseGuild` are each one step over every store that the same storage keeps: no other call sees a part of the data gone and a part still there.",
              "hash": "11934efa8fbc"
            }
          },
          {
            "text": "Erasing a person removes their account links, the subscriptions about them and the plugin entries they own.",
            "ref": "plan.md#56-erasure",
            "excerpt": {
              "ref": "plan.md#56-erasure",
              "heading": "5.6 Erasure",
              "paragraph": "`eraseUser` and `eraseGuild` are each one step over every store that the same storage keeps: no other call sees a part of the data gone and a part still there.",
              "hash": "11934efa8fbc"
            }
          },
          {
            "text": "Erasing a guild removes its subscriptions, its settings and the plugin entries of the guild and its members.",
            "ref": "plan.md#56-erasure",
            "excerpt": {
              "ref": "plan.md#56-erasure",
              "heading": "5.6 Erasure",
              "paragraph": "`eraseUser` and `eraseGuild` are each one step over every store that the same storage keeps: no other call sees a part of the data gone and a part still there.",
              "hash": "11934efa8fbc"
            }
          },
          {
            "text": "Account links stay when a guild is erased.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "13a9d11611e5"
            }
          }
        ],
        "defense": "A person who asks for their data to be deleted should not leave part of it behind, so one call covers every store and no other call sees half of it gone. Data is found by the person or the guild it belongs to, never by reading a text. An account link belongs to a person and to no guild, so it stays when a guild is erased.",
        "steps": [
          {
            "id": "s3.port",
            "what": "Add `UserDataEraser`, with `eraseUser` and `eraseGuild`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/UserDataEraser.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-erasurereportkt-and-userdataeraserkt"
          },
          {
            "id": "s3.memory",
            "what": "Have `InMemoryStorage` erase from every store under its one lock.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-inmemorystoragekt"
          },
          {
            "id": "s3.suite",
            "what": "State what each erasure removes and what it leaves, on one thread and on several at once.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/StorageUnderTest.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/UserDataEraserContract.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          }
        ],
        "tests": [
          "component — `UserDataEraserContract` (new, in the test fixtures): what goes and what stays, a recording after an erasure, and two cases on real threads",
          "gating — `InMemoryStorageGatingTest` (amended): an erasure of a person, of a guild and of an empty store"
        ],
        "risks": [
          "A message that a poll posted before the erasure stays posted; only the recording after it is refused",
          "What a plugin keeps outside these stores it erases itself"
        ],
        "source": "plan.md §5.6, §6.5, §6.6, §8.2, §9",
        "link": "plan.md#56-erasure"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`UserDataEraser` was built as a port of its own, and each of its two erasures runs as one step over every store. Readers on real threads found all of the data or none of it, and of four erasures at once one removed everything.",
            "state": "as-planned"
          },
          {
            "text": "`eraseUser` was built to remove the person's account links, the subscriptions whose subject they are in any guild, and the plugin entries they own, alone or as a member of a guild.",
            "state": "as-planned"
          },
          {
            "text": "`eraseGuild` was built to remove the guild's subscriptions, its settings, and the plugin entries of the guild and of its members.",
            "state": "as-planned"
          },
          {
            "text": "`eraseGuild` was built to leave account links alone, and a test finds the links of a guild's members still there after it.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/UserDataEraser.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionRows.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/UserDataEraserContract.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/StorageUnderTest.kt"
        ],
        "changes": [
          {
            "what": "The KDoc of `UserDataEraser` also says that no call undoes an erasure.",
            "why": "A consumer reads the API reference without the plan, so what cannot be undone stands there.",
            "when": "at the Document step, as the documentation was reconciled",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          }
        ]
      }
    },
    {
      "id": "erasure-report",
      "group": "Code",
      "name": "`ErasureReport`, what was erased, by dataset",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing can tell a person how much was erased. The names a report counts by have landed for account links, settings and plugin entries, and the one for subscriptions is missing.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DataSetName.kt:63` — the names of the library's own data, with none for subscriptions",
          "`../architecture.md:623` — the report, its names and its fixed entries",
          "`../69-storage-keyed-stores/plan.md:2275` — what the keyed stores leave to this unit, the subscriptions' name among it"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "counts-by-dataset",
          "name": "Counts by `DataSetName`, the store's fixed datasets always present, merged with `plus`",
          "verdict": "accepted",
          "why": "A fixed dataset with nothing in it counts 0, so a missing one means a store was not covered. The store's report and each plugin's add up, with an empty report as the start. Job states belong to no person and are not in it.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "counts-per-table",
          "name": "Counts per table",
          "verdict": "declined",
          "why": "An in-memory store has none, and a migration would rename what a person sees.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "total-in-the-report",
          "name": "A total beside the counts",
          "verdict": "declined",
          "why": "A person is shown the count of each dataset. A caller that wants a sum adds the counts.",
          "source": "plan.md §4",
          "link": "plan.md#no-total-in-the-report"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The report counts what was removed for each dataset.",
            "ref": "plan.md#57-the-report",
            "excerpt": {
              "ref": "plan.md#57-the-report",
              "heading": "5.7 The report",
              "paragraph": "`ErasureReport(counts)` keeps a copy of `counts`, sorted by dataset name, that nobody can change. It prints alike for equal counts, and `Empty` can be shared. · A negative count is refused with `IllegalArgumentException`. · `plus` sums the counts per dataset, keeps every name of both reports, changes neither, and throws `ArithmeticException` past an `Int`. `Empty` changes nothing it is added to. · There is no total: what a person is shown is the count of each dataset.",
              "hash": "3af529e842ed"
            }
          },
          {
            "text": "The fixed datasets of an erasure are always listed, with zeros.",
            "ref": "plan.md#56-erasure",
            "excerpt": {
              "ref": "plan.md#56-erasure",
              "heading": "5.6 Erasure",
              "paragraph": "`eraseUser` and `eraseGuild` are each one step over every store that the same storage keeps: no other call sees a part of the data gone and a part still there.",
              "hash": "11934efa8fbc"
            }
          },
          {
            "text": "A plugin's dataset is listed only when something of it was removed.",
            "ref": "plan.md#56-erasure",
            "excerpt": {
              "ref": "plan.md#56-erasure",
              "heading": "5.6 Erasure",
              "paragraph": "`eraseUser` and `eraseGuild` are each one step over every store that the same storage keeps: no other call sees a part of the data gone and a part still there.",
              "hash": "11934efa8fbc"
            }
          },
          {
            "text": "Two reports add up by plus.",
            "ref": "plan.md#57-the-report",
            "excerpt": {
              "ref": "plan.md#57-the-report",
              "heading": "5.7 The report",
              "paragraph": "`ErasureReport(counts)` keeps a copy of `counts`, sorted by dataset name, that nobody can change. It prints alike for equal counts, and `Empty` can be shared. · A negative count is refused with `IllegalArgumentException`. · `plus` sums the counts per dataset, keeps every name of both reports, changes neither, and throws `ArithmeticException` past an `Int`. `Empty` changes nothing it is added to. · There is no total: what a person is shown is the count of each dataset.",
              "hash": "3af529e842ed"
            }
          }
        ],
        "defense": "A person is told how much went from each set of data. A store always lists its fixed datasets, so a missing one shows that a store was left out, and a plugin is listed only when it lost something. Reports add up, so what a plugin erased itself joins the store's own report.",
        "steps": [
          {
            "id": "s3.port",
            "what": "Add `ErasureReport`, a sorted copy of the counts that nobody can change, with `plus` and `Empty`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/ErasureReport.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-erasurereportkt-and-userdataeraserkt"
          },
          {
            "id": "s3.report",
            "what": "Test what a report keeps and refuses, and that adding reports gives the same result in any order.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/ErasureReportTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/ErasureReportDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#83-component-set"
          }
        ],
        "tests": [
          "component — `ErasureReportTest` (new): the counts sorted, added up by name and closed to change, and a negative count refused",
          "deterministic — `ErasureReportDeterministicTest` (new): sums in any order and grouping, and a count past an `Int` refused",
          "component — `StoredValuesTest` (amended): equality and the printed form"
        ],
        "risks": [
          "A sum past an `Int` throws `ArithmeticException`",
          "Later releases read the name `core.subscriptions`, so it is fixed for good"
        ],
        "source": "plan.md §5.6, §5.7, §6.6, §8.3, §8.4",
        "link": "plan.md#57-the-report"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`ErasureReport` was built over a sorted copy of its counts, one for each dataset, that nobody can change. A negative count is refused.",
            "state": "as-planned"
          },
          {
            "text": "An erasure of a person was built to always name `core.account_links` and `core.subscriptions`, and one of a guild `core.subscriptions` and `core.guild_settings`, with 0 where nothing was found.",
            "state": "as-planned"
          },
          {
            "text": "A plugin's dataset was named only when an entry of that plugin was removed.",
            "state": "as-planned"
          },
          {
            "text": "`plus` was built to add the counts name by name and to keep the names of both reports. A sum past an `Int` is refused with `ArithmeticException`, and `ErasureReport.Empty` changes nothing it is added to.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/ErasureReport.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/ErasureReportTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/ErasureReportDeterministicTest.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/UserDataEraserContract.kt"
        ],
        "changes": [
          {
            "what": "The cases of `ErasureReportTest` stand in regions, some of them in another order than the plan's table.",
            "why": "Each region holds the cases of one behaviour, as in the other classes of the set. The cases are the plan's.",
            "when": "recorded at stage s6, Documents and comments",
            "ref": "final-implementation.md#some-tests-are-arranged-and-described-otherwise"
          }
        ]
      }
    },
    {
      "id": "flow-page-helpers",
      "group": "Code",
      "name": "The `Flow` page helpers",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "risk",
        "summary": "Every caller of a paged read writes its own loop, and one mistake is easy to make. Taking the next position from a subscription after recording it, instead of from the page as read, resumes past rows that were never read.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt:148` — a paged read that a caller has to loop over",
          "`../research/storage-port-shapes.md:221` — the mistake, and why it is the main reason for the helpers",
          "`../architecture.md:594` — the helpers are extension functions, never members"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "extension-functions",
          "name": "Cold `Flow` helpers as extension functions on the ports, Experimental",
          "verdict": "accepted",
          "why": "Each takes the next position from the page it just read, so the mistake cannot be made. No store can answer them differently. They stay Experimental until the tracker and the feed poll use them.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-extension-and-stability"
        },
        {
          "id": "flow-members",
          "name": "`Flow` helpers as members of the ports",
          "verdict": "declined",
          "why": "Two stores could then diverge.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "stable-from-the-start",
          "name": "The helpers at the Stable Core tier",
          "verdict": "declined",
          "why": "They are a convenience over a settled contract, and nothing has used them yet.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-extension-and-stability"
        },
        {
          "id": "lists-without-pages",
          "name": "A helper for the lists that are not paged as well",
          "verdict": "declined",
          "why": "The settings of a guild and the links of a person are read whole, so there is no page to go on from.",
          "source": "plan.md §4",
          "link": "plan.md#no-helpers-for-the-lists-that-are-not-paged"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each of the four paged reads has an extension function that returns its pages as a Flow.",
            "ref": "plan.md#58-the-page-helpers",
            "excerpt": {
              "ref": "plan.md#58-the-page-helpers",
              "heading": "5.8 The page helpers",
              "paragraph": "`dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` are extension functions that return `Flow<Result<List<T>>>`. All four go through one private function.",
              "hash": "61696e412694"
            }
          },
          {
            "text": "A failure is emitted once and ends the flow.",
            "ref": "plan.md#58-the-page-helpers",
            "excerpt": {
              "ref": "plan.md#58-the-page-helpers",
              "heading": "5.8 The page helpers",
              "paragraph": "`dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` are extension functions that return `Flow<Result<List<T>>>`. All four go through one private function.",
              "hash": "61696e412694"
            }
          },
          {
            "text": "The position is taken before a page is emitted, so a collector may record its rows.",
            "ref": "plan.md#58-the-page-helpers",
            "excerpt": {
              "ref": "plan.md#58-the-page-helpers",
              "heading": "5.8 The page helpers",
              "paragraph": "`dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` are extension functions that return `Flow<Result<List<T>>>`. All four go through one private function.",
              "hash": "61696e412694"
            }
          },
          {
            "text": "The helpers are Experimental.",
            "ref": "plan.md#51-shape",
            "excerpt": {
              "ref": "plan.md#51-shape",
              "heading": "5.1 Shape",
              "paragraph": "Ten new main files in `com.spartanlabs.bottools.storage`:",
              "hash": "ddfc49df17a4"
            }
          }
        ],
        "defense": "Every caller of a paged list needs the same loop, and the one easy mistake in it loses rows. All four helpers go through one function that takes the position before it hands the page over. As extension functions they work alike over every store, and they stay Experimental until something has polled through them.",
        "steps": [
          {
            "id": "s4.helpers",
            "what": "Add the four helpers over one private function, reading 100 elements a page unless a size is given.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoragePages.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#67-storagepageskt"
          },
          {
            "id": "s4.tests",
            "what": "Test the pages, a failure at the first page and later, and a collector that records each row.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePagesTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          }
        ],
        "tests": [
          "component — `StoragePagesTest` (new): every page in order, a failure emitted once, nothing read before the flow is collected, and a collector that records its rows",
          "gating — `InMemoryStorageGatingTest` (amended): the four helpers, page by page"
        ],
        "risks": [
          "An operator that buffers the flow reads pages ahead of the collector; the positions stay right",
          "The helpers are marked Experimental, so the ABI dump does not show them"
        ],
        "source": "plan.md §5.8, §6.7, §8.3, §9",
        "link": "plan.md#58-the-page-helpers"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages` were built as extension functions on the two ports, over one private function. Each returns its pages as a `Flow`, 100 elements a page unless a size is given, and a size out of range is refused at the call.",
            "state": "as-planned"
          },
          {
            "text": "A failure was made to be emitted once and to end the flow, on the first page or on a later one. A page shorter than the size ends it too, and no empty page is emitted.",
            "state": "as-planned"
          },
          {
            "text": "The next position is taken from a page before the page is emitted. A collector that recorded each row as it came met every row once.",
            "state": "as-planned"
          },
          {
            "text": "The four were marked Experimental, so the API dump does not list them and stayed at 614 lines.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoragePages.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePagesTest.kt"
        ],
        "changes": [
          {
            "what": "The cases of `StoragePagesTest` stand in regions, some of them in another order than the plan's table.",
            "why": "Each region holds the cases of one behaviour, as in the other classes of the set. The cases are the plan's.",
            "when": "recorded at stage s6, Documents and comments",
            "ref": "final-implementation.md#some-tests-are-arranged-and-described-otherwise"
          },
          {
            "what": "`StoragePagesTest` was given two cases beyond the plan's, 12 in all: what the store throws, a cancellation or another exception, reaches the collector after the pages before it, and a buffered collector that records each row meets every row once.",
            "why": "The helpers promise that a store's exception is thrown to the collector and that a buffered flow keeps its positions right, and the two cases hold them to it.",
            "when": "at the Correction of Quality Review 3",
            "ref": "final-implementation.md#the-page-helpers-have-two-more-cases"
          },
          {
            "what": "The KDoc of `dueSubscriptionPages` shows one collection as a Mermaid sequence diagram. That of all four helpers says that the flow runs in the coroutine context of its collector, and names the store whose KDoc draws the scan. `StoragePages.kt` has a line comment that its listing lacks.",
            "why": "The organisation's documentation levels ask for a sequence diagram in the source of a coroutine flow that is not trivial, and a caller relies on where the flow runs.",
            "when": "at the Document step, as the documentation was reconciled",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          }
        ]
      }
    },
    {
      "id": "in-memory-storage",
      "group": "Code",
      "name": "`InMemoryStorage` over all six ports",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "`InMemoryStorage` implements four of the six ports. It keeps every store under one lock, with its rows grouped by what an erasure removes, but it has no subscriptions and no erasure.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt:43` — the four ports it implements",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt:46` — the one lock over every store",
          "`../architecture.md:693` — why one lock makes an erasure atomic"
        ],
        "source": "../architecture.md §7.7",
        "link": "../architecture.md#77-inmemorystorage"
      },
      "options": [
        {
          "id": "same-class-and-lock",
          "name": "The two ports added to the same class, under the same lock, with an index of due rows for each kind",
          "verdict": "accepted",
          "why": "An erasure is then one critical section over every store, as a call or a page read is. The index gives the due order without sorting on each read.",
          "source": "../architecture.md §7.7",
          "link": "../architecture.md#77-inmemorystorage"
        },
        {
          "id": "class-per-port",
          "name": "A class for each port",
          "verdict": "declined",
          "why": "One lock has to cover every store for an erasure to be atomic across them.",
          "source": "../research/storage-port-shapes.md §6.3",
          "link": "../research/storage-port-shapes.md#63-inmemorystorage"
        },
        {
          "id": "index-by-person",
          "name": "A second index from a person to their rows",
          "verdict": "declined",
          "why": "An erasure that looks through a whole store takes milliseconds at the size of a bot. The index can be added if that ever matters.",
          "source": "../research/storage-port-shapes.md §5",
          "link": "../research/storage-port-shapes.md#5-pitfalls-and-regrets"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "InMemoryStorage implements all six ports.",
            "ref": "plan.md#59-the-in-memory-store",
            "excerpt": {
              "ref": "plan.md#59-the-in-memory-store",
              "heading": "5.9 The in-memory store",
              "paragraph": "`InMemoryStorage` implements the six ports with one lock, so each call, an erasure included, is one step for every other.",
              "hash": "773c1bd75a27"
            }
          },
          {
            "text": "One lock serves every call, so an erasure is one step for every other call.",
            "ref": "plan.md#59-the-in-memory-store",
            "excerpt": {
              "ref": "plan.md#59-the-in-memory-store",
              "heading": "5.9 The in-memory store",
              "paragraph": "`InMemoryStorage` implements the six ports with one lock, so each call, an erasure included, is one step for every other.",
              "hash": "773c1bd75a27"
            }
          },
          {
            "text": "No index from a person to their rows is kept.",
            "ref": "plan.md#no-index-from-a-person-to-their-rows",
            "excerpt": {
              "ref": "plan.md#no-index-from-a-person-to-their-rows",
              "heading": "No index from a person to their rows",
              "paragraph": "An erasure in memory looks through the rows (§5.9). An index would be state of `InMemoryStorage` alone, and can be added without changing a signature.",
              "hash": "188a92004281"
            }
          }
        ],
        "defense": "One lock over every store makes an erasure one step without any further rule. The subscriptions are kept sorted in both orders they are read in, so a page starts at its position and a paused row costs a due read nothing. An erasure looks through the rows instead of keeping an index, which suits the small stores this class is for.",
        "steps": [
          {
            "id": "s2.memory",
            "what": "Add `SubscriptionRows`, the sorted rows, and the subscription store on `InMemoryStorage`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionRows.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-subscriptionrowskt"
          },
          {
            "id": "s3.memory",
            "what": "Add the erasure across every store, and say in the class's documentation what it costs.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-inmemorystoragekt"
          },
          {
            "id": "s5.smoke",
            "what": "Add a smoke case for each new operation.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#85-gating-set"
          },
          {
            "id": "s5.load",
            "what": "Record from many threads at once, compare the cost of a page in a small and a large store, and show that no value prints a stored text.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `InMemorySubscriptionStoreTest` and `InMemoryUserDataEraserTest` (new): the whole contract of both ports",
          "gating — `InMemoryStorageGatingTest` (amended): the new operations, their refusals and their misses",
          "nonfunctional — `InMemoryStorageNonFunctionalTest` and `StoredValuesNonFunctionalTest` (amended): threads, the cost of a page, and no stored text in a printed value"
        ],
        "risks": [
          "An erasure holds every other call while it looks through the rows",
          "A group whose rows are all gone keeps its empty map for as long as the store lives",
          "The cost case compares times, so a machine under heavy load could fail it with no defect"
        ],
        "source": "plan.md §5.9, §6.4, §6.5, §8.5, §8.6, §9",
        "link": "plan.md#59-the-in-memory-store"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`InMemoryStorage` was built to implement all six ports. Fifteen new smoke cases cover the subscriptions, the erasure and the page helpers.",
            "state": "as-planned"
          },
          {
            "text": "One lock serves every call, so an erasure is one step for every other call. Eight threads that recorded, read and removed at once lost nothing, and no page they read was torn.",
            "state": "as-planned"
          },
          {
            "text": "No index from a person to their rows was made: an erasure of a person looks through every subscription and every plugin entry. The subscriptions are kept sorted in both orders they are read in, and a page with a hundred times as many rows after it stayed within the bound of ten times the cost.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionRows.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt"
        ],
        "changes": [
          {
            "what": "The companion object of `InMemoryStorageGatingTest` also holds `NEVER`, `OTHER_KIND`, `LINK` and `ROWS`, four constants the plan does not list.",
            "why": "Several of the new cases use the same rows, the same account link and the same key of another kind. No case and no assertion differs.",
            "when": "recorded at stage s6, Documents and comments",
            "ref": "final-implementation.md#some-tests-are-arranged-and-described-otherwise"
          },
          {
            "what": "`InMemoryStorageGatingTest` was given three cases beyond the plan's, 36 in all: the order of texts, a pause that holds, and the cut of a time. The load case for the cost of a page also times a page of due subscriptions and one of a guild's subscriptions, each read after a position.",
            "why": "The smoke set then holds these three rules by itself, and the load case holds the cost of the later pages of a scan and not only of the first.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-three-more-cases"
          },
          {
            "what": "`InMemoryStorageNonFunctionalTest` was given two cases beyond the plan's, four in all: a page costs the same however many rows come before it, for each of the four paged reads, and a due page costs the same however many paused subscriptions it leaves out. No code changed.",
            "why": "With a walk from the first row put in the place of the lookup, the first case fails for each of the four reads, at 127 to 212 times the cost. With paused rows kept in the due order, the second fails at 375 times.",
            "when": "at the Corrections of Quality Review 2 and Quality Review 3",
            "ref": "final-implementation.md#the-cost-of-a-page-is-measured-deep-in-the-data-and-beside-paused-subscriptions-too"
          },
          {
            "what": "The KDoc of `InMemoryStorage` says what a caller meets: a call can be delayed by another one, noticeably by an erasure or by an `update` with a slow transform, and it blocks its thread while it waits. The plan's text also says that one call runs at a time, and what an erasure looks through. The KDoc of the internal `SubscriptionRows` says what its two reads return, where the plan's says how the rows are grouped, and the class has two line comments that its listing lacks.",
            "why": "A KDoc states what a type guarantees, and stays true when the way the rows are kept changes. No code changed.",
            "when": "at the Document step, as the documentation was reconciled",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          }
        ]
      }
    },
    {
      "id": "suppress-reasons",
      "group": "Code",
      "name": "One place for the reason of a `@Suppress`",
      "system": "storage",
      "where": "`bottools-core`: six files of `storage`, `failure`, `logging` and `result`",
      "gap": {
        "kind": "debt",
        "summary": "The reason for a suppressed check stands in two places. Two files give it above the KDoc and four between the KDoc and the annotation, so a reader has to look in both. Only comments move.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt:26` — the reason above the KDoc, as in `StorageException.kt`",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt:21` — the reason right above the annotation, as in `EventCatalogue.kt`, `EventFields.kt` and `Results.kt`",
          "`../69-storage-keyed-stores/consequences.md:253` — the follow-up that #69 left for the next change to one of these files"
        ],
        "source": "../69-storage-keyed-stores/consequences.md §6",
        "link": "../69-storage-keyed-stores/consequences.md#6-follow-ups"
      },
      "options": [
        {
          "id": "one-place-in-every-file",
          "name": "The reason in one place, in every file that has one",
          "verdict": "accepted",
          "why": "This run changes `InMemoryStorage.kt`, so it takes the follow-up along, for all six files.",
          "source": "../69-storage-keyed-stores/consequences.md §6",
          "link": "../69-storage-keyed-stores/consequences.md#6-follow-ups"
        },
        {
          "id": "reason-above-the-kdoc",
          "name": "The reason above the KDoc",
          "verdict": "declined",
          "why": "Every other file has it between the KDoc and the annotation, directly above the line it explains.",
          "source": "plan.md §1, §2.1",
          "link": "plan.md#21-baseline"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The reason of a @Suppress stands between the KDoc and the annotation in every main source.",
            "ref": "plan.md#68-landed-texts-that-change",
            "excerpt": {
              "ref": "plan.md#68-landed-texts-that-change",
              "heading": "6.8 Landed texts that change",
              "paragraph": "`storage/StorageException.kt`, the KDoc of the class (s2). The two sentences about stored texts, at lines 22 and 23, become:",
              "hash": "cfc6e3dc5f07"
            }
          },
          {
            "text": "Only StorageException.kt and InMemoryStorage.kt change; the other files already keep to it.",
            "ref": "plan.md#21-baseline",
            "excerpt": {
              "ref": "plan.md#21-baseline",
              "heading": "2.1 Baseline",
              "paragraph": "The baseline is `main` at `beedfda`, after pull request #84, which landed the keyed stores (their plan, as built).",
              "hash": "628760403219"
            }
          }
        ],
        "defense": "The reason belongs directly above the line it explains, where most files have it already. Two files change, and the change moves comments alone.",
        "steps": [
          {
            "id": "s6.comments",
            "what": "Move the reason under the KDoc in the two files that have it above.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StorageException.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#68-landed-texts-that-change"
          }
        ],
        "tests": [],
        "risks": [
          "No check holds the place of the comment, so a later file could put it elsewhere"
        ],
        "source": "plan.md §2.1, §6.8",
        "link": "plan.md#68-landed-texts-that-change"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The reason of each `@Suppress` in the main sources stands directly above the annotation, and below the KDoc where there is one.",
            "state": "as-planned"
          },
          {
            "text": "Two reasons were moved, those of `StorageException` and `InMemoryStorage`. The other files kept theirs where they were.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StorageException.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
        ]
      }
    },
    {
      "id": "contract-suite",
      "group": "Tests",
      "name": "The completed contract suite",
      "system": "storage",
      "where": "`bottools-core`: its test fixtures and component tests",
      "gap": {
        "kind": "missing",
        "summary": "The suite holds a store to four ports only. Nothing would check a due scan that records rows as it goes, or that an erasure is one step for a reader on another thread. The first acceptance criterion of #4 waits for both.",
        "evidence": [
          "`bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt` — one of the suite's four classes; none covers subscriptions or erasure",
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt:38` — the second store the suite runs on, with the same four ports",
          "`../architecture.md:719` — what the suite pins beyond the plain cases"
        ],
        "source": "../architecture.md §7.8",
        "link": "../architecture.md#78-the-port-contract-suite"
      },
      "options": [
        {
          "id": "two-more-classes",
          "name": "One abstract class for each of the two ports, run on both test stores in the component set",
          "verdict": "accepted",
          "why": "It pins a scan that records as it goes, an erasure as a reader on another thread sees it, and the report's fixed datasets. The SQLite storage later runs the same classes.",
          "source": "../architecture.md §7.8",
          "link": "../architecture.md#78-the-port-contract-suite"
        },
        {
          "id": "erasure-on-one-thread",
          "name": "The erasure tested on the test's one thread",
          "verdict": "declined",
          "why": "One thread cannot come between the steps of a section that never suspends, so the test would pass whatever the store did.",
          "source": "../research/storage-port-shapes.md §6.7",
          "link": "../research/storage-port-shapes.md#67-what-the-contract-suite-pins-beyond-the-happy-paths"
        },
        {
          "id": "one-test-over-both-stores",
          "name": "One parameterized test that compares the in-memory and the SQLite reports",
          "verdict": "declined",
          "why": "It needs every implementation on one classpath. The suite fixes what a report must hold instead, so equal data gives equal reports.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The suite gains a class for each of the two ports, so each of the six has one.",
            "ref": "plan.md#511-the-contract-suite",
            "excerpt": {
              "ref": "plan.md#511-the-contract-suite",
              "heading": "5.11 The contract suite",
              "paragraph": "`SubscriptionStoreContract` and `UserDataEraserContract` join the four classes in the test fixtures, in the same form: one abstract class for a port, a protected abstract factory, every test on its own store, and no test that waits for time to pass. · `UserDataEraserContract` needs all six ports over one set of data, which `StorageUnderTest` holds. It fits one object that implements every port as well as a store for each. · `UserDataEraserContract` has two cases on real threads, and each fills and erases one storage 200 times: · Four readers go round and round while the data is erased. One …",
              "hash": "af2828e7d456"
            }
          },
          {
            "text": "Each class runs over InMemoryStorage and over a store that runs each call on another dispatcher.",
            "ref": "plan.md#511-the-contract-suite",
            "excerpt": {
              "ref": "plan.md#511-the-contract-suite",
              "heading": "5.11 The contract suite",
              "paragraph": "`SubscriptionStoreContract` and `UserDataEraserContract` join the four classes in the test fixtures, in the same form: one abstract class for a port, a protected abstract factory, every test on its own store, and no test that waits for time to pass. · `UserDataEraserContract` needs all six ports over one set of data, which `StorageUnderTest` holds. It fits one object that implements every port as well as a store for each. · `UserDataEraserContract` has two cases on real threads, and each fills and erases one storage 200 times: · Four readers go round and round while the data is erased. One …",
              "hash": "af2828e7d456"
            }
          },
          {
            "text": "Two cases on real threads hold an erasure to one step.",
            "ref": "plan.md#511-the-contract-suite",
            "excerpt": {
              "ref": "plan.md#511-the-contract-suite",
              "heading": "5.11 The contract suite",
              "paragraph": "`SubscriptionStoreContract` and `UserDataEraserContract` join the four classes in the test fixtures, in the same form: one abstract class for a port, a protected abstract factory, every test on its own store, and no test that waits for time to pass. · `UserDataEraserContract` needs all six ports over one set of data, which `StorageUnderTest` holds. It fits one object that implements every port as well as a store for each. · `UserDataEraserContract` has two cases on real threads, and each fills and erases one storage 200 times: · Four readers go round and round while the data is erased. One …",
              "hash": "af2828e7d456"
            }
          }
        ],
        "defense": "The suite states what a store promises as tests that any store can run. An erasure in several steps looks right on one thread, so two cases use real threads: readers that look while the data goes, and callers that erase the same data at once. With a class for each of the six ports, the first acceptance criterion of #4 is met.",
        "steps": [
          {
            "id": "s2.suite",
            "what": "Add the contract of the subscriptions, 39 cases, and move the texts, the limits and the page reader that two contracts now need to the shared support.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/SubscriptionStoreContract.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/ContractSupport.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          },
          {
            "id": "s2.runs",
            "what": "Run it over the in-memory store and over the one that changes threads.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemorySubscriptionStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingSubscriptionStoreTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          },
          {
            "id": "s3.suite",
            "what": "Add the contract of the erasure, 9 cases, over all six ports of one storage, and run it over both stores.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/StorageUnderTest.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/UserDataEraserContract.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryUserDataEraserTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingUserDataEraserTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          },
          {
            "id": "s7.sets",
            "what": "Run each test set by its own task, which shows a class that sits in the wrong set.",
            "files": [
              "bottools-core/src/test/"
            ],
            "check": "`./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest`",
            "link": "plan.md#88-what-to-run-r-1025"
          }
        ],
        "tests": [
          "component — `SubscriptionStoreContract` and `UserDataEraserContract` (new, in the test fixtures), each run by an `InMemory…` and a `Suspending…` class (new)",
          "component — `PluginKvStoreContract` (amended): the shared texts, limits and page reader, with no case changed"
        ],
        "risks": [
          "The two cases on real threads depend on timing: an erasure in several steps can pass a run, the more so on few cores",
          "The suite writes only through a store, so it cannot show how one reads a broken row: the SQLite storage (#6) tests that itself"
        ],
        "source": "plan.md §5.11, §8.1 to §8.3, §8.8",
        "link": "plan.md#511-the-contract-suite"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The suite was given `SubscriptionStoreContract` with 39 cases and `UserDataEraserContract` with 9, so each of the six ports has a class.",
            "state": "as-planned"
          },
          {
            "text": "Both classes pass over `InMemoryStorage` and over the store that runs each call on another dispatcher. Each test set was also run by its own task, and each passes.",
            "state": "as-planned"
          },
          {
            "text": "Two cases on real threads were built for the erasure: readers that look while the data goes, and callers that erase the same data at once.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/SubscriptionStoreContract.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/UserDataEraserContract.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/StorageUnderTest.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/ContractSupport.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemorySubscriptionStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingSubscriptionStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryUserDataEraserTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingUserDataEraserTest.kt"
        ]
      }
    },
    {
      "id": "implementation-gate",
      "group": "Tests",
      "name": "The gate on implementing the two new ports",
      "system": "storage",
      "where": "`bottools-core`: its component tests",
      "gap": {
        "kind": "risk",
        "summary": "A new port can land without its gate and no check would fail. The test that reads the gate from class files names its ports one by one, and neither the ABI dump nor the compiler notices a port that lacks it.",
        "evidence": [
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt:30` — the list of ports, written by hand",
          "`../architecture.md:1182` — the risk, and the test that answers it"
        ],
        "source": "../architecture.md §10",
        "link": "../architecture.md#10-extension-and-stability"
      },
      "options": [
        {
          "id": "gate-and-extend-the-list",
          "name": "Both ports gated by `ExperimentalForInheritanceBotToolsApi`, and added to the test's list",
          "verdict": "accepted",
          "why": "The library can add a method to a port in a feature release, and a gate that goes missing fails a test.",
          "source": "../69-storage-keyed-stores/plan.md §11",
          "link": "../69-storage-keyed-stores/plan.md#11-interfaces-with-sibling-units"
        },
        {
          "id": "supported-extension-now",
          "name": "Implementing the two ports as a Supported Extension from the start",
          "verdict": "declined",
          "why": "The ports graduate once the SQLite storage and an application have built against them.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-extension-and-stability"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Implementing either new port needs the opt-in for inheritance; calling one needs none.",
            "ref": "plan.md#510-the-gate",
            "excerpt": {
              "ref": "plan.md#510-the-gate",
              "heading": "5.10 The gate",
              "paragraph": "`SubscriptionStore` and `UserDataEraser` carry `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`, as the four stores do. Each is a plain interface. Implementing or delegating needs `@OptIn` on the class; calling, passing and mocking need nothing. Neither the compiler nor the ABI dump notices when the annotation goes, so `StoragePortsGateTest` reads each port's class file for it.",
              "hash": "68e6882076d4"
            }
          },
          {
            "text": "The gate test reads the class files of both new ports too.",
            "ref": "plan.md#510-the-gate",
            "excerpt": {
              "ref": "plan.md#510-the-gate",
              "heading": "5.10 The gate",
              "paragraph": "`SubscriptionStore` and `UserDataEraser` carry `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`, as the four stores do. Each is a plain interface. Implementing or delegating needs `@OptIn` on the class; calling, passing and mocking need nothing. Neither the compiler nor the ABI dump notices when the annotation goes, so `StoragePortsGateTest` reads each port's class file for it.",
              "hash": "68e6882076d4"
            }
          }
        ],
        "defense": "The library will add methods to these ports in feature releases, which breaks whoever implements one, so implementing asks for an opt-in and calling does not. Neither the compiler nor the ABI dump notices when the annotation goes, so a test reads each port's class file for it.",
        "steps": [
          {
            "id": "s2.port",
            "what": "Put the gate on `SubscriptionStore`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionStore.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-subscriptionstorekt-datasetnamekt-and-pluginkvstorekt"
          },
          {
            "id": "s3.port",
            "what": "Put the gate on `UserDataEraser`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/UserDataEraser.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-erasurereportkt-and-userdataeraserkt"
          },
          {
            "id": "s5.gate",
            "what": "Add both ports to the list the gate test reads.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          }
        ],
        "tests": [
          "component — `StoragePortsGateTest` (amended): both new ports"
        ],
        "risks": [
          "The test rests on how a release-candidate compiler writes the annotation: it runs again on the move to Kotlin 2.5.0",
          "No test compiles an implementation that lacks the opt-in"
        ],
        "source": "plan.md §5.10, §8.3, §8.8, §9",
        "link": "plan.md#510-the-gate"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`SubscriptionStore` and `UserDataEraser` were both built with the gate: implementing either needs the opt-in for inheritance, and calling one needs none.",
            "state": "as-planned"
          },
          {
            "text": "Both were added to the list of `StoragePortsGateTest`, which now reads the class files of all six ports. It also holds that `InMemoryStorage` carries no gate.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/SubscriptionStore.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/UserDataEraser.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt"
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "storage",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Both documents describe four stores. The README says that `InMemoryStorage` implements the four in memory, which this change makes untrue, and neither names subscriptions or erasure.",
        "evidence": [
          "`README.md:27` — `InMemoryStorage`, \"which implements the four in memory\"",
          "`CHANGELOG.md:81` — `InMemoryStorage` implements the four stores"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "documents-with-the-change",
          "name": "Both documents updated with this change",
          "verdict": "accepted",
          "why": "Every unit records what it adds in the README and the changelog.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README lists the subscriptions, the erasure and the page helpers.",
            "ref": "plan.md#69-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#69-readme-changelog-and-contributing",
              "heading": "6.9 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows.",
              "hash": "4eb5b87ab696"
            }
          },
          {
            "text": "The CHANGELOG gains one entry under Unreleased.",
            "ref": "plan.md#69-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#69-readme-changelog-and-contributing",
              "heading": "6.9 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows.",
              "hash": "4eb5b87ab696"
            }
          },
          {
            "text": "The module table of CONTRIBUTING names the erasure.",
            "ref": "plan.md#69-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#69-readme-changelog-and-contributing",
              "heading": "6.9 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows.",
              "hash": "4eb5b87ab696"
            }
          }
        ],
        "defense": "The README and CONTRIBUTING list what `bottools-core` holds, so both gain the new parts. The changelog gains one bullet, and its sentence that `InMemoryStorage` implements the four stores loses the number. The phase design carries a dated note on the points this unit settles, which lands with the change.",
        "steps": [
          {
            "id": "s6.readme",
            "what": "Add the subscriptions, the erasure and the page helpers to the README's list of what `bottools-core` holds.",
            "files": [
              "README.md"
            ],
            "link": "plan.md#69-readme-changelog-and-contributing"
          },
          {
            "id": "s6.changelog",
            "what": "Add one bullet under Added in the changelog's `[Unreleased]`, and take the number of stores out of the bullet before it.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#69-readme-changelog-and-contributing"
          },
          {
            "id": "s6.contributing",
            "what": "Name the erasure in the `bottools-core` row of CONTRIBUTING's module table.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#69-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [
          "How the README and the API reference read is checked by eye, not by a test"
        ],
        "source": "plan.md §6.9, §6.10, §8.8",
        "link": "plan.md#69-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The README's list of what `bottools-core` holds was given `SubscriptionStore`, `UserDataEraser` with its `ErasureReport`, and the page helpers. It says that `InMemoryStorage` implements all the stores.",
            "state": "as-planned"
          },
          {
            "text": "The changelog was given one entry under Unreleased, for the subscriptions, the erasure and the page helpers. The entry before it no longer gives the number of stores.",
            "state": "as-planned"
          },
          {
            "text": "The `bottools-core` row of CONTRIBUTING's module table was made to name the erasure of a person's or a guild's data.",
            "state": "as-planned"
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
      "system": "storage",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The dump of the module's public API holds four stores. The two new ports are Stable Core to call, so the build's check fails until the dump is regenerated.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:290` — `InMemoryStorage` with its four ports",
          "`../architecture.md:1151` — changes that touch the dump land one after the other"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-regenerated",
          "name": "The dump regenerated with this change, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "why": "The new declarations are recorded where a review sees them. The `Flow` helpers are Experimental, so the dump leaves them out.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The API dump grows from 499 to 614 lines.",
            "ref": "plan.md#611-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#611-the-abi-dump-and-the-version",
              "heading": "6.11 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 499 to 614 lines: 562 after s1, 593 after s2 and 614 after s3. s4 adds nothing, because the page helpers are Experimental. One line changes, the header of `InMemoryStorage`, which names its interfaces; every other difference is an added line.",
              "hash": "3672cdb6a050"
            }
          },
          {
            "text": "The version stays 1.0.0-SNAPSHOT.",
            "ref": "plan.md#611-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#611-the-abi-dump-and-the-version",
              "heading": "6.11 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 499 to 614 lines: 562 after s1, 593 after s2 and 614 after s3. s4 adds nothing, because the page helpers are Experimental. One line changes, the header of `InMemoryStorage`, which names its interfaces; every other difference is an added line.",
              "hash": "3672cdb6a050"
            }
          }
        ],
        "defense": "The ports are Stable Core to call, so the dump records them, and each stage that adds a public declaration regenerates it and reviews the lines it gained. One line changes, the header of `InMemoryStorage`, and every other difference is an added line. Nothing is released yet, so the version stays.",
        "steps": [
          {
            "id": "s1.dump",
            "what": "Regenerate the dump after each of the first three stages and review it: 562 lines, then 593, then 614.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiCheck`",
            "link": "plan.md#611-the-abi-dump-and-the-version"
          },
          {
            "id": "s7.core",
            "what": "Run the module's whole check with the final dump.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#88-what-to-run-r-1025"
          },
          {
            "id": "s7.publication",
            "what": "Read the generated POM and module metadata: neither names the test fixtures or a test library.",
            "files": [
              "bottools-core/build.gradle.kts"
            ],
            "check": "`./gradlew :bottools-core:generatePomFileForMavenPublication :bottools-core:generateMetadataFileForMavenPublication`",
            "link": "plan.md#88-what-to-run-r-1025"
          },
          {
            "id": "s7.reference",
            "what": "Check that the new declarations reach the umbrella's jars and the aggregated API reference.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate`",
            "link": "plan.md#88-what-to-run-r-1025"
          }
        ],
        "tests": [],
        "risks": [
          "The dump shows neither the gate on the two ports nor the page helpers",
          "The later units #70 and #72 regenerate the same dump, so they land after this one"
        ],
        "source": "plan.md §6.11, §5.12, §8.8, §11",
        "link": "plan.md#611-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The dump was regenerated after each of the first three stages, from 499 lines to 562, 593 and then 614. One line was changed, the header of `InMemoryStorage`, which names the two ports it gained; every other difference is an added line.",
            "state": "as-planned"
          },
          {
            "text": "The version stayed `1.0.0-SNAPSHOT`, and no build file was changed. The generated POM and module metadata name no test fixtures and no test library.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/api/bottools-core.api"
        ],
        "changes": [
          {
            "what": "The commit's subject is `feat(core): add subscription storage and user-data erasure`, where the plan's is `feat(core): add subscriptions, user-data erasure and page helpers`.",
            "why": "The difference is one of wording: the commit holds all that the plan puts into it, the page helpers among it, and the changelog's entry names them.",
            "when": "at the code's commit, `419d5bf`",
            "ref": "final-implementation.md#the-commit-has-another-subject"
          }
        ]
      }
    },
    {
      "id": "kinds-and-durable-store",
      "group": "Left for later",
      "name": "The subscription kinds and the durable store",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "No kind of subscription is defined, and nothing keeps a subscription after the process ends. The store of this change is in memory, so due reads that survive a restart need the SQLite storage behind the same port.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SubscriptionKind.kt:21` — core defines no kind; the module that polls one does",
          "`../architecture.md:607` — the kinds of the whole plan, each with the module it belongs to"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "left-to-their-owners",
          "name": "The kinds left to the modules that poll them (#10, #15) and the durable store to #6",
          "verdict": "accepted",
          "why": "Core names nothing that another module owns, and the SQLite storage runs this suite once the ports are complete.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Core holds no list of kinds, because the module that polls a kind defines it (#10, #15).",
            "ref": "plan.md#no-kinds-and-no-helpers-that-build-keys",
            "excerpt": {
              "ref": "plan.md#no-kinds-and-no-helpers-that-build-keys",
              "heading": "No kinds and no helpers that build keys",
              "paragraph": "Core holds no list of subscription kinds. The module that polls a kind defines its constant and the helpers that build and read its keys: the match tracker and game news (#10) and the feeds plugin (#15).",
              "hash": "6d0f12af00d0"
            }
          },
          {
            "text": "The durable store is the SQLite storage's (#6).",
            "ref": "plan.md#no-durable-store",
            "excerpt": {
              "ref": "plan.md#no-durable-store",
              "heading": "No durable store",
              "paragraph": "The SQLite storage is #6.",
              "hash": "6e957dcca188"
            }
          }
        ],
        "defense": "A kind means something only to the module that polls it, so that module defines it and the helpers that build its keys. The durable store needs the whole contract first, which this unit completes. Polling, its delays and the pause threshold belong to the modules that poll and to the bot runtime (#7).",
        "steps": [],
        "tests": [],
        "risks": [
          "Whether 2048 characters hold every feed address and account id is settled only when #10 and #15 store theirs"
        ],
        "source": "plan.md §4, §12",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Core was given no list of kinds: a `SubscriptionKind` stays an open name, and the modules that poll are left to define theirs (#10, #15).",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "41497292689c"
            }
          },
          {
            "state": "as-planned",
            "text": "No durable store was added: `InMemoryStorage` is the only store, and `bottools-data-sqlite` has no main code. The durable one stays with #6, which has the completed suite to run.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "41497292689c"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains `SubscriptionStore`, `UserDataEraser` and their value types, at Stable Core to call, and four `Flow` page helpers that are Experimental. `InMemoryStorage` then implements all six ports, and the contract suite covers each of them. The change only adds: no dependency, no build file and no other module changes, and the landed stores behave as they did. Nothing is published and the version stays at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the subscriptions and the erasure reach consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "storage",
        "effect": "additive",
        "summary": "Its public API gains two ports, six value types, one dataset name and four page helpers. Its ABI dump grows from 499 to 614 lines, with one line changed, the header of `InMemoryStorage`. It gains no dependency. The KDoc of the landed stores says more, and they behave as they did.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "system": "storage",
        "effect": "additive",
        "summary": "The umbrella's sources and javadoc jars and the aggregated reference gain the new declarations. The API pages print the sequence diagrams of `SubscriptionStore` and `dueSubscriptionPages` as their source text, since nothing in the documentation build draws them.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The module's check and the CI workflows",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`:bottools-core:check` gains 141 test cases, 96 of them the two new contract classes over two stores. Two cases run on real threads, and the timing comparison covers the subscriptions, the pages deep in the data and the paused rows a due read leaves out too. No workflow and no build convention changes.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The SQLite storage (#6)",
        "kind": "system",
        "system": "storage",
        "effect": "additive",
        "summary": "It has the whole contract to build against, six ports with a contract class for each.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "kind": "system",
        "system": "storage",
        "effect": "additive",
        "summary": "It erases a guild's data when a bot leaves, where that is configured, and adds its plugins' reports to the store's. The store's erasure already removes a plugin's stored entries.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The match tracker and game news (#10) and the feeds plugin (#15)",
        "kind": "system",
        "system": "storage",
        "effect": "additive",
        "summary": "They poll through this store, which takes the place of the earlier bot's last seen values.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Its import of the earlier data (MagicBot#4) writes a subscription with the cursor it starts from, and a second run changes no row that is there.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Code that implements `SubscriptionStore` or `UserDataEraser`, or delegates to one",
        "need": "required",
        "system": "storage",
        "summary": "Opt in on the class with `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`. Calling either needs nothing.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Code that calls a page helper",
        "need": "required",
        "system": "storage",
        "summary": "Opt in with `@OptIn(ExperimentalBotToolsApi::class)`, until the helpers leave Experimental.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Code that stores a target or a pause threshold from outside",
        "need": "required",
        "system": "storage",
        "summary": "Keep a target to 1 to 2048 characters and a threshold to at least 1: a value outside its rule makes the call throw.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The SQLite storage (#6)",
        "need": "required",
        "system": "storage",
        "summary": "Run all six classes of the suite, make each transition and each erasure one transaction, and report a stored row that a name, an id or a value type refuses as `Corrupt`, with tests of its own for that.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "need": "optional",
        "system": "storage",
        "summary": "Leave a plugin's own erasure empty by default: the store already removes the entries that the parent design has it remove.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The match tracker and game news (#10) and the feeds plugin (#15)",
        "need": "required",
        "system": "storage",
        "summary": "Define their kinds and the helpers that build their keys, name the person a row is about as its subject, and read `NotFound` from a recording as a row that is gone.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot's import (MagicBot#4)",
        "need": "required",
        "system": null,
        "summary": "Settle what it does with a target outside 1 to 2048 characters.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The typed settings (#70) and the configuration (#72)",
        "need": "required",
        "system": "storage",
        "summary": "Regenerate the ABI dump after this change; they take nothing else from it.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Consumers of `bottools-core` that store nothing",
        "need": "none",
        "system": "storage",
        "summary": "Nothing to change: the change only adds API, and no dependency.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`SubscriptionStore`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "storage",
        "summary": "What the channels of guilds follow: `subscribe`, `unsubscribe`, `read`, two paged lists, `recordSuccess`, `recordFailure`, which returns the updated row, `pause` and `resume`. Implementing it needs `ExperimentalForInheritanceBotToolsApi`. Where the work of a call runs is the implementation's choice.",
        "link": "plan.md#54-transitions"
      },
      {
        "surface": "`UserDataEraser`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "storage",
        "summary": "`eraseUser` and `eraseGuild`, each one step over every store of the same storage, which return a report. Implementing it needs `ExperimentalForInheritanceBotToolsApi`. No call undoes an erasure.",
        "link": "plan.md#56-erasure"
      },
      {
        "surface": "`SubscriptionKey`, `SubscriptionHealth`, `Subscription` and `DuePosition`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "Final classes that check their own values when they are made. `toString` leaves out the target, the cursor and the error, since a feed's address can carry credentials.",
        "link": "plan.md#53-the-values"
      },
      {
        "surface": "`SubscriptionSubject`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "Sealed, with two cases: a row is about `Nobody` or about one `User`.",
        "link": "plan.md#53-the-values"
      },
      {
        "surface": "`ErasureReport`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "The counts of what was removed, by dataset, sorted and closed to change. `plus` adds two reports up, and `Empty` holds none.",
        "link": "plan.md#57-the-report"
      },
      {
        "surface": "`DataSetName.Subscriptions`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "The name `core.subscriptions`, by which a report counts and a miss names what was asked. It is fixed for good before the first release.",
        "link": "plan.md#1-requirements"
      },
      {
        "surface": "`dueSubscriptionPages`, `guildSubscriptionPages`, `pluginEntryPages` and `guildEntryPages`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "storage",
        "summary": "Extension functions on the stores that read a paged list as a `Flow` of pages, 100 elements each unless a size is given. A failure is emitted once and ends the flow. Calling one needs `ExperimentalBotToolsApi`. The flow runs in the coroutine context of its collector.",
        "link": "plan.md#58-the-page-helpers"
      },
      {
        "surface": "The two new ports on `InMemoryStorage`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "The final class then implements all six ports under one lock. Its landed members do not change.",
        "link": "plan.md#59-the-in-memory-store"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "what": "The module's check gains 141 test cases, seven more than the 134 planned.",
        "why": "The Quality Reviews asked for three more smoke cases, two more load cases and two more cases for the page helpers. The `test` task runs 633 tests where the plan expects 626.",
        "when": "at the Corrections of the three Quality Reviews",
        "ref": "final-implementation.md#deviations",
        "entry": "downstream.2",
        "system": null
      },
      {
        "what": "The API pages print the sequence diagram of `dueSubscriptionPages` as its source text too, as they do that of `SubscriptionStore`.",
        "why": "The diagram was added beyond the plan, because the organisation's documentation levels ask for one in the source of a coroutine flow that is not trivial. Nothing in the documentation build draws it; the text above it says the same in words.",
        "when": "#71 landing",
        "entry": "downstream.1",
        "system": "storage",
        "ref": "consequences.md#5-known-gaps"
      },
      {
        "what": "Three more landed stores change, by their KDoc alone: `AccountLinkStore`, `GuildSettingStore` and `JobStateStore`. `AccountLinkStore` also says that a linked account can identify a person and that nothing there encrypts it.",
        "why": "A consumer reads the API reference without the plan, so what stored data can reveal stands there.",
        "when": "#71 landing",
        "entry": "downstream.0",
        "system": "storage",
        "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
      },
      {
        "what": "The API reference of each of the six ports says that where the work of a call runs is the implementation's choice, and that the caller resumes in its own coroutine context.",
        "why": "A caller relies on it, and no signature shows it.",
        "when": "#71 landing",
        "entry": "api.0",
        "system": "storage",
        "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
      },
      {
        "what": "The API reference of `UserDataEraser` says that no call undoes an erasure.",
        "why": "What cannot be undone stands where a consumer reads it.",
        "when": "#71 landing",
        "entry": "api.1",
        "system": "storage",
        "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
      },
      {
        "what": "The API reference of the four page helpers says that the flow runs in the coroutine context of its collector.",
        "why": "A caller relies on where the flow runs, and no signature shows it.",
        "when": "#71 landing",
        "entry": "api.6",
        "system": "storage",
        "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
      }
    ],
    "dump": {
      "computed": {
        "base": "2dd937d",
        "merge": "8224a77",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 499,
            "classes": 56,
            "members": 331
          },
          "after": {
            "lines": 614,
            "classes": 68,
            "members": 410
          },
          "classes": {
            "added": [
              "DuePosition",
              "ErasureReport",
              "ErasureReport$Companion",
              "Subscription",
              "SubscriptionHealth",
              "SubscriptionKey",
              "SubscriptionStore",
              "SubscriptionStore$DefaultImpls",
              "SubscriptionSubject",
              "SubscriptionSubject$Nobody",
              "SubscriptionSubject$User",
              "UserDataEraser"
            ],
            "removed": []
          },
          "members": {
            "added": 79,
            "removed": []
          },
          "addedKinds": {
            "final": 5,
            "nested": 4,
            "interface": 3
          },
          "seams": [
            {
              "name": "SubscriptionStore",
              "kind": "interface",
              "members": 12,
              "implementations": [
                {
                  "name": "InMemoryStorage",
                  "nested": false,
                  "isNew": false
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "SubscriptionSubject",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "SubscriptionSubject.Nobody",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "SubscriptionSubject.User",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [
                "InMemoryStorage.subscribe",
                "Subscription(…)",
                "SubscriptionStore.subscribe",
                "SubscriptionStore.DefaultImpls.subscribe"
              ],
              "returnedBy": [
                "Subscription.getSubject"
              ]
            },
            {
              "name": "UserDataEraser",
              "kind": "interface",
              "members": 2,
              "implementations": [
                {
                  "name": "InMemoryStorage",
                  "nested": false,
                  "isNew": false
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
    "updated": "2026-12-24T14:16:28Z",
    "added": [
      {
        "class": "InMemorySubscriptionStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemorySubscriptionStoreTest.kt",
        "tests": 39,
        "rows": [
          "subscription-store",
          "subscription-health",
          "due-reads",
          "in-memory-storage",
          "contract-suite"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 39,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "SuspendingSubscriptionStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingSubscriptionStoreTest.kt",
        "tests": 39,
        "rows": [
          "subscription-store",
          "contract-suite"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 39,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "InMemoryUserDataEraserTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryUserDataEraserTest.kt",
        "tests": 9,
        "rows": [
          "user-data-eraser",
          "erasure-report",
          "in-memory-storage",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "SuspendingUserDataEraserTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingUserDataEraserTest.kt",
        "tests": 9,
        "rows": [
          "user-data-eraser",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "ErasureReportTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/ErasureReportTest.kt",
        "tests": 5,
        "rows": [
          "erasure-report"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "ErasureReportDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/ErasureReportDeterministicTest.kt",
        "tests": 4,
        "rows": [
          "erasure-report"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "StoragePagesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePagesTest.kt",
        "tests": 12,
        "rows": [
          "flow-page-helpers"
        ],
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T07:13:33Z"
        }
      }
    ],
    "amended": [
      {
        "class": "StoredValuesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
        "tests": 11,
        "rows": [
          "subscription-health",
          "due-reads",
          "erasure-report"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "StoredTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
        "tests": 4,
        "rows": [
          "subscription-store"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "RecordedTimeDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/RecordedTimeDeterministicTest.kt",
        "tests": 3,
        "rows": [
          "subscription-health",
          "due-reads"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "StorageNamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
        "tests": 5,
        "rows": [
          "subscription-store"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "StoragePortsGateTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt",
        "tests": 2,
        "rows": [
          "implementation-gate"
        ],
        "stage": "s5",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "InMemoryStorageGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
        "tests": 36,
        "rows": [
          "subscription-store",
          "subscription-health",
          "due-reads",
          "user-data-eraser",
          "erasure-report",
          "flow-page-helpers",
          "in-memory-storage"
        ],
        "stage": "s5",
        "result": {
          "state": "passed",
          "passed": 36,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T07:01:19Z"
        }
      },
      {
        "class": "InMemoryStorageNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
        "tests": 4,
        "rows": [
          "due-reads",
          "in-memory-storage"
        ],
        "stage": "s5",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T07:13:33Z"
        }
      },
      {
        "class": "StoredValuesNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
        "tests": 2,
        "rows": [
          "subscription-store",
          "subscription-health"
        ],
        "stage": "s5",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "InMemoryPluginKvStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 25,
        "result": {
          "state": "passed",
          "passed": 25,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "StorageExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      },
      {
        "class": "SuspendingPluginKvStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 25,
        "result": {
          "state": "passed",
          "passed": 25,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T06:53:40Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "build-logic": {
          "gating": 3,
          "component": 16,
          "integration": 17,
          "deterministic": 5,
          "e2e": 4,
          "nonfunctional": 2
        }
      }
    }
  },
  "roadmap": {
    "issue": 4,
    "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
    "asOf": "2026-12-24",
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 66,
        "title": "Phase 2 · 3 — Ids and validated names",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 67,
        "title": "Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 68,
        "title": "Phase 2 · 5 — Named logging events and their emitter",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 69,
        "title": "Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
      "issue": 10,
      "note": "the kinds of the match tracker and game news, the helpers that build their keys, and their polling"
    },
    {
      "issue": 15,
      "note": "the same for the feeds plugin"
    },
    {
      "issue": 7,
      "note": "the calls that erase, and the merge of the plugins' reports"
    },
    {
      "issue": 6,
      "note": "the durable store runs the six classes of the suite, and tests broken stored rows itself"
    },
    {
      "name": "The graduation of the six ports from the implementation gate",
      "note": "to `@SupportedExtension`, once the SQLite storage and an application have built against them"
    },
    {
      "name": "The graduation of the page helpers",
      "note": "once the match tracker and the feed poll use them"
    },
    {
      "name": "The move to Kotlin 2.5.0",
      "note": "runs the gate test again, since it searches for what the compiler writes; due before the first release"
    },
    {
      "name": "A warning for an ignored `Result`",
      "note": "a choice for the whole library; no issue holds it yet"
    },
    {
      "name": "Drawing Mermaid diagrams on the API pages",
      "note": "a change to the documentation build; no issue holds it yet"
    },
    {
      "name": "An index from a person to their rows in `InMemoryStorage`",
      "note": "if a bot holds so many rows that an erasure is felt; no signature changes with it"
    }
  ],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "64": "../64-failure-foundations/dashboard.html",
    "65": "../65-test-fixtures-packaging/dashboard.html",
    "66": "../66-ids-and-names/dashboard.html",
    "67": "../67-text-codecs/dashboard.html",
    "68": "../68-logging-events/dashboard.html",
    "69": "../69-storage-keyed-stores/dashboard.html",
    "70": "../70-typed-settings/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "storage": "../../../../dashboards/storage/index.html"
    }
  }
}
);
