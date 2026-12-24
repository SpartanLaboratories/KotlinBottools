/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 69,
  "slug": "69-storage-keyed-stores",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores",
  "kind": "issue",
  "title": "Keyed stores",
  "issueTitle": "Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite",
  "function": "`bottools-core` has ids, names and failures, but nothing that stores a bot's data; the earlier framework kept it in XML files found by a guild's name. This run adds the `com.spartanlabs.bottools.storage` package: four ports, `GuildSettingStore`, `PluginKvStore`, `JobStateStore` and `AccountLinkStore`, each method one unit of work that returns a `Result`; `StorageException` with its six kinds; and `DataSetName` and the paging contract the ports share. `InMemoryStorage` implements the four for tests and for a bot that needs no durable data. A contract suite in core's unpublished test fixtures states what every store must do, so the SQLite storage (#6) can run the same tests later. Subscriptions and erasure follow in #71. Unit 6 of #4, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-24T00:15:57Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-69-keyed-stores",
  "baseline": {
    "ref": "main",
    "sha": "55020365bdad2e8a5e9ea4c438e9bd0a17ab7f98",
    "date": "2026-12-23"
  },
  "asBuilt": {
    "sha": "beedfda1add0302d131269eed6a24b318e115ba7",
    "merge": "beedfda1add0302d131269eed6a24b318e115ba7",
    "pr": 84,
    "date": "2026-12-24",
    "at": "2026-12-24T04:13:20Z",
    "footprint": {
      "computed": {
        "base": "8aa0568",
        "merge": "beedfda",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 89,
        "add": 49844,
        "del": 6444,
        "byKind": {
          "code": {
            "files": 21,
            "add": 2527,
            "del": 0
          },
          "tests": {
            "files": 26,
            "add": 1439,
            "del": 40
          },
          "dump": {
            "files": 1,
            "add": 238,
            "del": 0
          },
          "build": {
            "files": 1,
            "add": 6,
            "del": 0
          },
          "documents": {
            "files": 11,
            "add": 2901,
            "del": 4
          },
          "boards": {
            "files": 29,
            "add": 42733,
            "del": 6400
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 37,
          "add": 45617,
          "del": 6400,
          "kinds": {
            "documents": 2884,
            "boards": 49133
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 23,
              "add": 39654,
              "del": 6279,
              "kinds": {
                "documents": 2884,
                "boards": 43049
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 20,
                  "add": 38689,
                  "del": 6100,
                  "kinds": {
                    "documents": 2884,
                    "boards": 41905
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 17,
                      "add": 38107,
                      "del": 6069,
                      "kinds": {
                        "documents": 2884,
                        "boards": 41292
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 14,
              "add": 5963,
              "del": 121,
              "kinds": {
                "boards": 6084
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/storage/",
                  "files": 4,
                  "add": 5827,
                  "del": 0,
                  "kinds": {
                    "boards": 5827
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/ids-and-names/",
                  "files": 3,
                  "add": 33,
                  "del": 32,
                  "kinds": {
                    "boards": 65
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/logging-events/",
                  "files": 2,
                  "add": 15,
                  "del": 13,
                  "kinds": {
                    "boards": 28
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/text-codecs/",
                  "files": 1,
                  "add": 4,
                  "del": 2,
                  "kinds": {
                    "boards": 6
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 49,
          "add": 4210,
          "del": 40,
          "kinds": {
            "code": 2527,
            "tests": 1479,
            "dump": 238,
            "build": 6
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 47,
              "add": 3966,
              "del": 40,
              "kinds": {
                "code": 2527,
                "tests": 1479
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 26,
                  "add": 1439,
                  "del": 40,
                  "kinds": {
                    "tests": 1479
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 26,
                      "add": 1439,
                      "del": 40,
                      "kinds": {
                        "tests": 1479
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 16,
                  "add": 1410,
                  "del": 0,
                  "kinds": {
                    "code": 1410
                  },
                  "system": "storage",
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 16,
                      "add": 1410,
                      "del": 0,
                      "kinds": {
                        "code": 1410
                      },
                      "system": "storage"
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/testFixtures/",
                  "files": 5,
                  "add": 1117,
                  "del": 0,
                  "kinds": {
                    "code": 1117
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/testFixtures/kotlin/",
                      "files": 5,
                      "add": 1117,
                      "del": 0,
                      "kinds": {
                        "code": 1117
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
              "add": 238,
              "del": 0,
              "kinds": {
                "dump": 238
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/dashboard.html",
          "add": 10954,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/plan.js",
          "add": 5300,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/plan.json",
          "add": 5297,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 3262,
          "del": 1792,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 3250,
          "del": 1782,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 3250,
          "del": 1782,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/index.html",
          "add": 4099,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/plan.md",
          "add": 2323,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/content.json",
          "add": 1614,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/dashboard.html",
          "add": 1312,
          "del": 245,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/plan.js",
          "add": 1299,
          "del": 234,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/plan.json",
          "add": 1299,
          "del": 234,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt",
          "add": 441,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 323,
          "del": 61,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 321,
          "del": 59,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 321,
          "del": 59,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
          "add": 342,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt",
          "add": 268,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/consequences.md",
          "add": 256,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/final-implementation.md",
          "add": 240,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/api/bottools-core.api",
          "add": 238,
          "del": 0,
          "bin": false,
          "kind": "dump",
          "system": null
        },
        {
          "path": "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/JobStateStoreContract.kt",
          "add": 238,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 202,
          "del": 17,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/AccountLinkStoreContract.kt",
          "add": 208,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
          "add": 200,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 190,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 190,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/GuildSettingStoreContract.kt",
          "add": 160,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt",
          "add": 154,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvOwner.kt",
          "add": 113,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StorageException.kt",
          "add": 113,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 60,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/workspace.dsl",
          "add": 103,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/JobStateStore.kt",
          "add": 101,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DataSetName.kt",
          "add": 93,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StorageExceptionTest.kt",
          "add": 90,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
          "add": 90,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/AccountLinkStore.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSettingStore.kt",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/JobState.kt",
          "add": 71,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/ContractSupport.kt",
          "add": 70,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/AccountLink.kt",
          "add": 63,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvKey.kt",
          "add": 57,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSetting.kt",
          "add": 54,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
          "add": 54,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/DataSetNameTest.kt",
          "add": 53,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/RecordedTimeDeterministicTest.kt",
          "add": 53,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        }
      ],
      "rest": {
        "files": 39,
        "add": 566,
        "del": 112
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
    "since": "2026-12-24T04:18:35Z",
    "updated": "2026-12-24T04:18:35Z",
    "detail": "Landed in PR #84.",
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
        "text": "What does removing something that is not there return?",
        "options": [
          "Result<Boolean>: succeeds either way and says whether something was removed",
          "Result<Unit>, failing with NotFound when nothing was there",
          "Result<Unit>, succeeding either way"
        ],
        "answer": "Result<Boolean>: a removal succeeds either way, true when something was removed and false when nothing was there",
        "asked": "2026-12-24T00:39:01Z",
        "answered": "2026-12-24T01:02:07Z"
      },
      {
        "text": "Which text do the stores accept?",
        "options": [
          "Keys and accounts of 1 to 256 characters, unlimited values and cursors, broken surrogate pairs and U+0000 refused",
          "The same with 2,048 characters for keys and accounts",
          "As the first, with values and cursors limited to 65,536 characters",
          "The lengths of the first, with no check of the characters"
        ],
        "answer": "A key's text and an account hold 1 to 256 characters, counted as Unicode code points; setting values, entry values and job cursors have no length limit and may be empty; a broken surrogate pair or U+0000 is refused with IllegalArgumentException",
        "asked": "2026-12-24T00:39:01Z",
        "answered": "2026-12-24T01:02:07Z"
      },
      {
        "text": "When a job run fails, does the store also record when it is next due?",
        "options": [
          "recordFailure(job, nextDueAt)",
          "recordFailure(job), the due time unchanged"
        ],
        "answer": "Yes: recordFailure(job, nextDueAt) stores the next due time together with the failure",
        "asked": "2026-12-24T00:39:01Z",
        "answered": "2026-12-24T01:02:07Z"
      },
      {
        "text": "Should a dated note on the phase design's §7.6 record what this unit settles?",
        "options": [
          "Add the note with this change",
          "Keep these points in this unit's documents only"
        ],
        "answer": "Yes: this change adds the dated note to §7.6",
        "asked": "2026-12-24T00:39:01Z",
        "answered": "2026-12-24T01:02:07Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "Names and failures",
        "state": "done",
        "rows": [
          "storage-exception",
          "data-set-name",
          "abi-dump-and-version"
        ],
        "brief": "Stored data has names, and a failed call says what went wrong without holding a stored text",
        "kind": "work",
        "steps": [
          {
            "id": "names",
            "name": "DataSetName",
            "state": "done",
            "finished": "2026-12-24T02:14:07Z"
          },
          {
            "id": "kinds",
            "name": "StorageException and its six kinds",
            "state": "done",
            "finished": "2026-12-24T02:14:36Z"
          },
          {
            "id": "cases",
            "name": "their component and deterministic tests",
            "state": "done",
            "finished": "2026-12-24T02:15:52Z"
          }
        ],
        "started": "2026-12-24T02:13:11Z",
        "finished": "2026-12-24T02:15:52Z",
        "report": "DataSetName and StorageException with its six kinds are in bottools-core as the plan lists them. Their ten component and deterministic tests pass, the module's check passes, and the API dump gained 65 lines and lost none (326 lines)."
      },
      {
        "id": "s2",
        "name": "Stored values",
        "state": "done",
        "rows": [
          "guild-setting-store",
          "plugin-kv-store",
          "job-state-store",
          "account-link-store",
          "abi-dump-and-version"
        ],
        "brief": "Every value a store takes or returns checks itself when it is made",
        "kind": "work",
        "steps": [
          {
            "id": "text",
            "name": "the rule for stored texts",
            "state": "done",
            "finished": "2026-12-24T02:16:17Z"
          },
          {
            "id": "values",
            "name": "RecordedTime and the value types",
            "state": "done",
            "finished": "2026-12-24T02:17:00Z"
          },
          {
            "id": "checks",
            "name": "their component and deterministic tests",
            "state": "done",
            "finished": "2026-12-24T02:17:49Z"
          }
        ],
        "started": "2026-12-24T02:15:52Z",
        "finished": "2026-12-24T02:17:49Z",
        "report": "The rule for stored texts, RecordedTime and the six value types are in bottools-core as the plan lists them. Their eight component and deterministic tests pass, the module's check passes, and the API dump only gained lines (432 lines)."
      },
      {
        "id": "s3",
        "name": "Stores and contract",
        "state": "done",
        "rows": [
          "paging-contract",
          "guild-setting-store",
          "plugin-kv-store",
          "job-state-store",
          "account-link-store",
          "in-memory-storage",
          "implementation-gate",
          "contract-suite",
          "abi-dump-and-version"
        ],
        "brief": "The four stores exist, and one suite holds the in-memory store to their contract",
        "kind": "work",
        "steps": [
          {
            "id": "build",
            "name": "test fixtures on bottools-core",
            "state": "done",
            "finished": "2026-12-24T02:18:16Z"
          },
          {
            "id": "ports",
            "name": "the four interfaces and the page limit",
            "state": "done",
            "finished": "2026-12-24T02:19:24Z"
          },
          {
            "id": "suite",
            "name": "the contract's classes",
            "state": "done",
            "finished": "2026-12-24T02:21:32Z"
          },
          {
            "id": "memory",
            "name": "InMemoryStorage",
            "state": "done",
            "finished": "2026-12-24T02:21:48Z"
          },
          {
            "id": "runs",
            "name": "the suite over it and over a store on another dispatcher",
            "state": "done",
            "finished": "2026-12-24T02:23:16Z"
          }
        ],
        "started": "2026-12-24T02:17:49Z",
        "finished": "2026-12-24T02:23:16Z",
        "report": "The four stores, the page limit, InMemoryStorage and the contract suite are built as the plan lists them. The suite's 59 cases pass over the in-memory store and again over a store on another dispatcher, 118 in all. The module's check passes, and the API dump is 499 lines: 238 added in one block, none removed or changed."
      },
      {
        "id": "s4",
        "name": "Gate, smoke and load",
        "state": "done",
        "rows": [
          "implementation-gate",
          "in-memory-storage",
          "paging-contract",
          "storage-exception"
        ],
        "brief": "A store cannot lose its gate unnoticed, and the in-memory store holds up under threads and size",
        "kind": "work",
        "steps": [
          {
            "id": "helper",
            "name": "one reader of class files for every test",
            "state": "done",
            "finished": "2026-12-24T02:24:06Z"
          },
          {
            "id": "gate",
            "name": "the gate test",
            "state": "done",
            "finished": "2026-12-24T02:24:49Z"
          },
          {
            "id": "smoke",
            "name": "the gating tests",
            "state": "done",
            "finished": "2026-12-24T02:25:17Z"
          },
          {
            "id": "load",
            "name": "the nonfunctional tests",
            "state": "done",
            "finished": "2026-12-24T02:26:23Z"
          }
        ],
        "started": "2026-12-24T02:23:16Z",
        "finished": "2026-12-24T02:26:23Z",
        "report": "One helper reads class files for the gate test and the five older tests. The gate test passes, and failed as it should when the annotation was taken off JobStateStore for a try. The gating and nonfunctional tests pass, and so does the module's check: 457 tests, no failure and no skip."
      },
      {
        "id": "s5",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "The repository's documents describe the stores",
        "kind": "work",
        "started": "2026-12-24T02:26:23Z",
        "finished": "2026-12-24T02:26:44Z",
        "report": "The README's list of what bottools-core holds, the changelog and the contributing guide's module table carry the plan's text on the keyed stores."
      },
      {
        "id": "s6",
        "name": "Proof",
        "state": "done",
        "rows": [
          "abi-dump-and-version",
          "contract-suite"
        ],
        "brief": "The module, what it publishes and the API reference pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "core",
            "name": "check bottools-core",
            "state": "done",
            "finished": "2026-12-24T02:26:53Z"
          },
          {
            "id": "sets",
            "name": "run each set's task",
            "state": "done",
            "finished": "2026-12-24T02:27:19Z"
          },
          {
            "id": "publication",
            "name": "read the generated POM and module metadata",
            "state": "done",
            "finished": "2026-12-24T02:27:30Z"
          },
          {
            "id": "reference",
            "name": "check the umbrella's jars and the aggregated reference",
            "state": "done",
            "finished": "2026-12-24T02:28:24Z"
          }
        ],
        "started": "2026-12-24T02:26:44Z",
        "finished": "2026-12-24T02:28:24Z",
        "report": "All four proofs pass. The module's check: 457 tests, no failure and no skip. The set tasks: gating 20, component 335, deterministic 70, nonfunctional 17, each new class under its own set. The generated POM and module metadata name no test fixtures and no test library. The umbrella's sources jar holds the 16 storage files, and the root API reference has the storage package page.",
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
          "finished": "2026-12-24T02:58:55Z",
          "report": "The chosen gaps are closed and the module check passes with 492 tests. The remaining two are recorded as known gaps."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-24T04:18:35Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-24T00:15:57Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-24T00:15:57Z",
          "ended": "2026-12-24T00:39:01Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-24T00:15:57Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "What does removing something that is not there return?",
              "options": [
                "Result<Boolean>: succeeds either way and says whether something was removed",
                "Result<Unit>, failing with NotFound when nothing was there",
                "Result<Unit>, succeeding either way"
              ],
              "answer": "Result<Boolean>: a removal succeeds either way, true when something was removed and false when nothing was there",
              "asked": "2026-12-24T00:39:01Z",
              "answered": "2026-12-24T01:02:07Z"
            },
            {
              "text": "Which text do the stores accept?",
              "options": [
                "Keys and accounts of 1 to 256 characters, unlimited values and cursors, broken surrogate pairs and U+0000 refused",
                "The same with 2,048 characters for keys and accounts",
                "As the first, with values and cursors limited to 65,536 characters",
                "The lengths of the first, with no check of the characters"
              ],
              "answer": "A key's text and an account hold 1 to 256 characters, counted as Unicode code points; setting values, entry values and job cursors have no length limit and may be empty; a broken surrogate pair or U+0000 is refused with IllegalArgumentException",
              "asked": "2026-12-24T00:39:01Z",
              "answered": "2026-12-24T01:02:07Z"
            },
            {
              "text": "When a job run fails, does the store also record when it is next due?",
              "options": [
                "recordFailure(job, nextDueAt)",
                "recordFailure(job), the due time unchanged"
              ],
              "answer": "Yes: recordFailure(job, nextDueAt) stores the next due time together with the failure",
              "asked": "2026-12-24T00:39:01Z",
              "answered": "2026-12-24T01:02:07Z"
            },
            {
              "text": "Should a dated note on the phase design's §7.6 record what this unit settles?",
              "options": [
                "Add the note with this change",
                "Keep these points in this unit's documents only"
              ],
              "answer": "Yes: this change adds the dated note to §7.6",
              "asked": "2026-12-24T00:39:01Z",
              "answered": "2026-12-24T01:02:07Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-24T01:02:07Z",
          "ended": "2026-12-24T01:02:50Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-24T01:02:07Z"
          },
          "detail": "The recommended answer was taken for all four storage questions.",
          "interview": [
            {
              "text": "What does removing something that is not there return?",
              "options": [
                "Result<Boolean>: succeeds either way and says whether something was removed",
                "Result<Unit>, failing with NotFound when nothing was there",
                "Result<Unit>, succeeding either way"
              ],
              "answer": "Result<Boolean>: a removal succeeds either way, true when something was removed and false when nothing was there",
              "asked": "2026-12-24T00:39:01Z",
              "answered": "2026-12-24T01:02:07Z"
            },
            {
              "text": "Which text do the stores accept?",
              "options": [
                "Keys and accounts of 1 to 256 characters, unlimited values and cursors, broken surrogate pairs and U+0000 refused",
                "The same with 2,048 characters for keys and accounts",
                "As the first, with values and cursors limited to 65,536 characters",
                "The lengths of the first, with no check of the characters"
              ],
              "answer": "A key's text and an account hold 1 to 256 characters, counted as Unicode code points; setting values, entry values and job cursors have no length limit and may be empty; a broken surrogate pair or U+0000 is refused with IllegalArgumentException",
              "asked": "2026-12-24T00:39:01Z",
              "answered": "2026-12-24T01:02:07Z"
            },
            {
              "text": "When a job run fails, does the store also record when it is next due?",
              "options": [
                "recordFailure(job, nextDueAt)",
                "recordFailure(job), the due time unchanged"
              ],
              "answer": "Yes: recordFailure(job, nextDueAt) stores the next due time together with the failure",
              "asked": "2026-12-24T00:39:01Z",
              "answered": "2026-12-24T01:02:07Z"
            },
            {
              "text": "Should a dated note on the phase design's §7.6 record what this unit settles?",
              "options": [
                "Add the note with this change",
                "Keep these points in this unit's documents only"
              ],
              "answer": "Yes: this change adds the dated note to §7.6",
              "asked": "2026-12-24T00:39:01Z",
              "answered": "2026-12-24T01:02:07Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-24T01:02:50Z",
          "ended": "2026-12-24T02:11:56Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-24T02:10:30Z"
          },
          "detail": "The change adds one public package to the core module, no new dependency and nothing published, and what it leaves goes to typed settings (#70), subscriptions and erasure (#71) and the SQLite storage (#6).",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-24T01:02:50Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-24T01:02:50Z",
                "finished": "2026-12-24T01:35:51Z",
                "report": "The unit still fits the code as built, and its types, stores and contract suite compile and pass in a trial build."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-24T01:35:51Z",
                "finished": "2026-12-24T01:50:51Z",
                "report": "The draft holds the whole unit: sixteen source files, a contract suite of 59 cases, six stages and the wording of every document the change touches."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-24T01:50:51Z",
                "finished": "2026-12-24T02:02:37Z",
                "report": "The plan holds: its listed code passes 146 new tests stage by stage, the contract suite now also suits a store that changes threads, and cancelled reads, entries written during a scan and out-of-range times each have a test.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-24T02:02:37Z",
                "finished": "2026-12-24T02:10:30Z",
                "report": "The change adds one public package to the core module, no new dependency and nothing published, and what it leaves goes to typed settings (#70), subscriptions and erasure (#71) and the SQLite storage (#6)."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-24T02:10:30Z",
                "finished": "2026-12-24T02:11:56Z",
                "report": "The plan is complete in six stages, with no open consideration."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-24T02:11:56Z",
          "ended": "2026-12-24T02:13:11Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-24T02:11:56Z"
          },
          "detail": "The plan is complete in six stages, with no open consideration.",
          "branch": "feat/issue-69-keyed-stores"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-24T02:13:11Z",
          "ended": "2026-12-24T02:29:34Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T02:28:24Z",
            "note": "s6 reported done; Quality Review next"
          },
          "detail": "All four proofs pass. The module's check: 457 tests, no failure and no skip. The set tasks: gating 20, component 335, deterministic 70, nonfunctional 17, each new class under its own set. The generated POM and module metadata name no test fixtures and no test library. The umbrella's sources jar holds the 16 storage files, and the root API reference has the storage package page.",
          "stages": [
            {
              "id": "s1",
              "name": "Names and failures",
              "state": "done",
              "rows": [
                "storage-exception",
                "data-set-name",
                "abi-dump-and-version"
              ],
              "brief": "Stored data has names, and a failed call says what went wrong without holding a stored text",
              "kind": "work",
              "steps": [
                {
                  "id": "names",
                  "name": "DataSetName",
                  "state": "done",
                  "finished": "2026-12-24T02:14:07Z"
                },
                {
                  "id": "kinds",
                  "name": "StorageException and its six kinds",
                  "state": "done",
                  "finished": "2026-12-24T02:14:36Z"
                },
                {
                  "id": "cases",
                  "name": "their component and deterministic tests",
                  "state": "done",
                  "finished": "2026-12-24T02:15:52Z"
                }
              ],
              "started": "2026-12-24T02:13:11Z",
              "finished": "2026-12-24T02:15:52Z",
              "report": "DataSetName and StorageException with its six kinds are in bottools-core as the plan lists them. Their ten component and deterministic tests pass, the module's check passes, and the API dump gained 65 lines and lost none (326 lines)."
            },
            {
              "id": "s2",
              "name": "Stored values",
              "state": "done",
              "rows": [
                "guild-setting-store",
                "plugin-kv-store",
                "job-state-store",
                "account-link-store",
                "abi-dump-and-version"
              ],
              "brief": "Every value a store takes or returns checks itself when it is made",
              "kind": "work",
              "steps": [
                {
                  "id": "text",
                  "name": "the rule for stored texts",
                  "state": "done",
                  "finished": "2026-12-24T02:16:17Z"
                },
                {
                  "id": "values",
                  "name": "RecordedTime and the value types",
                  "state": "done",
                  "finished": "2026-12-24T02:17:00Z"
                },
                {
                  "id": "checks",
                  "name": "their component and deterministic tests",
                  "state": "done",
                  "finished": "2026-12-24T02:17:49Z"
                }
              ],
              "started": "2026-12-24T02:15:52Z",
              "finished": "2026-12-24T02:17:49Z",
              "report": "The rule for stored texts, RecordedTime and the six value types are in bottools-core as the plan lists them. Their eight component and deterministic tests pass, the module's check passes, and the API dump only gained lines (432 lines)."
            },
            {
              "id": "s3",
              "name": "Stores and contract",
              "state": "done",
              "rows": [
                "paging-contract",
                "guild-setting-store",
                "plugin-kv-store",
                "job-state-store",
                "account-link-store",
                "in-memory-storage",
                "implementation-gate",
                "contract-suite",
                "abi-dump-and-version"
              ],
              "brief": "The four stores exist, and one suite holds the in-memory store to their contract",
              "kind": "work",
              "steps": [
                {
                  "id": "build",
                  "name": "test fixtures on bottools-core",
                  "state": "done",
                  "finished": "2026-12-24T02:18:16Z"
                },
                {
                  "id": "ports",
                  "name": "the four interfaces and the page limit",
                  "state": "done",
                  "finished": "2026-12-24T02:19:24Z"
                },
                {
                  "id": "suite",
                  "name": "the contract's classes",
                  "state": "done",
                  "finished": "2026-12-24T02:21:32Z"
                },
                {
                  "id": "memory",
                  "name": "InMemoryStorage",
                  "state": "done",
                  "finished": "2026-12-24T02:21:48Z"
                },
                {
                  "id": "runs",
                  "name": "the suite over it and over a store on another dispatcher",
                  "state": "done",
                  "finished": "2026-12-24T02:23:16Z"
                }
              ],
              "started": "2026-12-24T02:17:49Z",
              "finished": "2026-12-24T02:23:16Z",
              "report": "The four stores, the page limit, InMemoryStorage and the contract suite are built as the plan lists them. The suite's 59 cases pass over the in-memory store and again over a store on another dispatcher, 118 in all. The module's check passes, and the API dump is 499 lines: 238 added in one block, none removed or changed."
            },
            {
              "id": "s4",
              "name": "Gate, smoke and load",
              "state": "done",
              "rows": [
                "implementation-gate",
                "in-memory-storage",
                "paging-contract",
                "storage-exception"
              ],
              "brief": "A store cannot lose its gate unnoticed, and the in-memory store holds up under threads and size",
              "kind": "work",
              "steps": [
                {
                  "id": "helper",
                  "name": "one reader of class files for every test",
                  "state": "done",
                  "finished": "2026-12-24T02:24:06Z"
                },
                {
                  "id": "gate",
                  "name": "the gate test",
                  "state": "done",
                  "finished": "2026-12-24T02:24:49Z"
                },
                {
                  "id": "smoke",
                  "name": "the gating tests",
                  "state": "done",
                  "finished": "2026-12-24T02:25:17Z"
                },
                {
                  "id": "load",
                  "name": "the nonfunctional tests",
                  "state": "done",
                  "finished": "2026-12-24T02:26:23Z"
                }
              ],
              "started": "2026-12-24T02:23:16Z",
              "finished": "2026-12-24T02:26:23Z",
              "report": "One helper reads class files for the gate test and the five older tests. The gate test passes, and failed as it should when the annotation was taken off JobStateStore for a try. The gating and nonfunctional tests pass, and so does the module's check: 457 tests, no failure and no skip."
            },
            {
              "id": "s5",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "The repository's documents describe the stores",
              "kind": "work",
              "started": "2026-12-24T02:26:23Z",
              "finished": "2026-12-24T02:26:44Z",
              "report": "The README's list of what bottools-core holds, the changelog and the contributing guide's module table carry the plan's text on the keyed stores."
            },
            {
              "id": "s6",
              "name": "Proof",
              "state": "done",
              "rows": [
                "abi-dump-and-version",
                "contract-suite"
              ],
              "brief": "The module, what it publishes and the API reference pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core",
                  "state": "done",
                  "finished": "2026-12-24T02:26:53Z"
                },
                {
                  "id": "sets",
                  "name": "run each set's task",
                  "state": "done",
                  "finished": "2026-12-24T02:27:19Z"
                },
                {
                  "id": "publication",
                  "name": "read the generated POM and module metadata",
                  "state": "done",
                  "finished": "2026-12-24T02:27:30Z"
                },
                {
                  "id": "reference",
                  "name": "check the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-24T02:28:24Z"
                }
              ],
              "started": "2026-12-24T02:26:44Z",
              "finished": "2026-12-24T02:28:24Z",
              "report": "All four proofs pass. The module's check: 457 tests, no failure and no skip. The set tasks: gating 20, component 335, deterministic 70, nonfunctional 17, each new class under its own set. The generated POM and module metadata name no test fixtures and no test library. The umbrella's sources jar holds the 16 storage files, and the root API reference has the storage package page.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-24T02:29:34Z",
          "ended": "2026-12-24T02:37:58Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T02:29:34Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T02:37:58Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "note": "The code has no finding. All 457 tests of `bottools-core` ran in this review and passed. Asked for: four places where the tests are thin made stronger. The findings touch the contract suite, the in-memory store, the paging contract and the names of datasets."
            }
          ]
        },
        {
          "since": "2026-12-24T02:40:58Z",
          "ended": "2026-12-24T02:46:11Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T02:40:58Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T02:46:11Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "The code has no finding. The six test classes this review reports ran and passed, 46 cases. Asked for: the gating set made to cover more. Of the six kinds of `StorageException` it builds only `NotFound` and `Busy`, and it checks none of three refusals: a `Conflict` with a blank reason, a `Corrupt` with a blank detail and a `JobState` with a negative count of failures. The finding touches the storage failures and the job state store."
            }
          ]
        },
        {
          "since": "2026-12-24T02:47:27Z",
          "ended": "2026-12-24T02:53:07Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T02:47:27Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T02:53:07Z",
              "findings": {
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "note": "No defect was found in the code. All 480 tests of `bottools-core` ran in this review and passed. Asked for: four gaps in the tests closed, chiefly in the gating set, and one sentence of the as-built record, which claims too much, narrowed. Gaps in the tests of paging, of a job's times and of the scan of a guild's entries are among them. The findings touch the storage failures, the contract suite, the paging contract and the job state store."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-24T02:37:58Z",
          "ended": "2026-12-24T02:40:58Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T02:40:27Z",
            "note": "1 of 2 stages done"
          },
          "detail": "The four test gaps are closed; the module check passes with 474 tests.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-24T02:40:27Z",
                "report": "The four test gaps are closed; the module check passes with 474 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "todo"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T02:37:58Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "note": "The code has no finding. All 457 tests of `bottools-core` ran in this review and passed. Asked for: four places where the tests are thin made stronger. The findings touch the contract suite, the in-memory store, the paging contract and the names of datasets."
            }
          ]
        },
        {
          "since": "2026-12-24T02:46:11Z",
          "ended": "2026-12-24T02:47:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T02:47:03Z",
            "note": "1 of 2 stages done"
          },
          "detail": "The gating set now covers the whole public surface of the storage package; the module check passes with 480 tests.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-24T02:47:03Z",
                "report": "The gating set now covers the whole public surface of the storage package; the module check passes with 480 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "todo"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T02:46:11Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "The code has no finding. The six test classes this review reports ran and passed, 46 cases. Asked for: the gating set made to cover more. Of the six kinds of `StorageException` it builds only `NotFound` and `Busy`, and it checks none of three refusals: a `Conflict` with a blank reason, a `Corrupt` with a blank detail and a `JobState` with a negative count of failures. The finding touches the storage failures and the job state store."
            }
          ]
        },
        {
          "since": "2026-12-24T02:56:21Z",
          "ended": "2026-12-24T02:58:55Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T02:58:55Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The chosen gaps are closed and the module check passes with 492 tests. The remaining two are recorded as known gaps.",
          "remediation": {
            "pass": 3,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "finished": "2026-12-24T02:58:55Z",
                "report": "The chosen gaps are closed and the module check passes with 492 tests. The remaining two are recorded as known gaps."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T02:53:07Z",
              "findings": {
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "note": "No defect was found in the code. All 480 tests of `bottools-core` ran in this review and passed. Asked for: four gaps in the tests closed, chiefly in the gating set, and one sentence of the as-built record, which claims too much, narrowed. Gaps in the tests of paging, of a job's times and of the scan of a guild's entries are among them. The findings touch the storage failures, the contract suite, the paging contract and the job state store.",
              "route": "remediation"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-24T02:58:55Z",
          "ended": "2026-12-24T04:01:59Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-24T03:59:50Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-24T03:01:29Z",
                "finished": "2026-12-24T03:11:52Z",
                "report": "The documentation check found seven items, each a comment, an import or a layout point."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-24T03:11:52Z",
                "finished": "2026-12-24T03:27:16Z",
                "report": "The documentation findings are applied; the module check passes with 492 tests and the Dokka build has no warnings."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-24T03:27:16Z",
                "report": "The documentation findings are applied; the module check passes with 492 tests and the Dokka build has no warnings."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-24T03:27:16Z",
                "finished": "2026-12-24T03:44:42Z",
                "report": "The plan records are reconciled; the README and CHANGELOG needed no change."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-24T03:44:42Z",
                "report": "The plan records are reconciled; the README and CHANGELOG needed no change."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-24T03:46:38Z",
                "finished": "2026-12-24T03:57:04Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-24T03:57:04Z",
                "finished": "2026-12-24T03:59:50Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-24T04:01:59Z",
          "ended": "2026-12-24T04:02:39Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-24T04:01:59Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-24T04:02:39Z",
          "ended": "2026-12-24T04:18:35Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-24T04:14:06Z"
          },
          "detail": "Landed in PR #84."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-24",
        "at": "2026-12-24T02:37:58Z",
        "findings": {
          "test": 4,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 4
        },
        "route": "remediation",
        "note": "The code has no finding. All 457 tests of `bottools-core` ran in this review and passed. Asked for: four places where the tests are thin made stronger. The findings touch the contract suite, the in-memory store, the paging contract and the names of datasets."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-24",
        "at": "2026-12-24T02:46:11Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "remediation",
        "note": "The code has no finding. The six test classes this review reports ran and passed, 46 cases. Asked for: the gating set made to cover more. Of the six kinds of `StorageException` it builds only `NotFound` and `Busy`, and it checks none of three refusals: a `Conflict` with a blank reason, a `Corrupt` with a blank detail and a `JobState` with a negative count of failures. The finding touches the storage failures and the job state store."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-24",
        "at": "2026-12-24T02:53:07Z",
        "findings": {
          "test": 4,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 4
        },
        "note": "No defect was found in the code. All 480 tests of `bottools-core` ran in this review and passed. Asked for: four gaps in the tests closed, chiefly in the gating set, and one sentence of the as-built record, which claims too much, narrowed. Gaps in the tests of paging, of a job's times and of the scan of a guild's entries are among them. The findings touch the storage failures, the contract suite, the paging contract and the job state store.",
        "route": "remediation"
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
        "since": "2026-12-24T00:39:01Z",
        "ended": "2026-12-24T01:02:07Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-24T02:53:07Z",
        "ended": "2026-12-24T02:56:21Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "remediation",
        "text": "Which of the remaining test findings should be closed before landing?",
        "options": [
          "Close the paging, job-time and guild-scan gaps and narrow the sentence",
          "Close all of them",
          "Narrow the sentence only"
        ],
        "answer": "Close the gaps in the tests of paging, of a job's times and of the guild scan, narrow the sentence of the as-built record, and leave the rest.",
        "asked": "2026-12-24T02:53:07Z",
        "answered": "2026-12-24T02:56:21Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-24T03:01:29Z",
          "finished": "2026-12-24T03:11:52Z",
          "report": "The documentation check found seven items, each a comment, an import or a layout point."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-24T03:11:52Z",
          "finished": "2026-12-24T03:27:16Z",
          "report": "The documentation findings are applied; the module check passes with 492 tests and the Dokka build has no warnings."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-24T03:27:16Z",
          "report": "The documentation findings are applied; the module check passes with 492 tests and the Dokka build has no warnings."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-24T03:27:16Z",
          "finished": "2026-12-24T03:44:42Z",
          "report": "The plan records are reconciled; the README and CHANGELOG needed no change."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-24T03:44:42Z",
          "report": "The plan records are reconciled; the README and CHANGELOG needed no change."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-24T03:46:38Z",
          "finished": "2026-12-24T03:57:04Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-24T03:57:04Z",
          "finished": "2026-12-24T03:59:50Z"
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
      "note": "written on this board at sized from #4's research summary (storage ports and `InMemoryStorage`; the implementation opt-in; time; the contract suite), its findings behind them and architecture §2.1, with this unit's row in §13.1, and from the code at the baseline"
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
      "note": "six stages, from the names and failures to a last one that proves the module, what it publishes and the API reference, with the consequences; the plan adds the options it weighed on what a removal returns, the length and the characters of a stored text, the due time after a failure, the form of the value types and how the suite compares an exception, and the phase design carries a dated note on the points this unit settles"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-24",
      "ref": "PR #84",
      "note": "merged as beedfda"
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
      "label": "Halted at the interview: waiting on you (four decisions about the storage ports)"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit still fits the code as built, and its types, stores and contract suite compile and pass in a trial build."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft holds the whole unit: sixteen source files, a contract suite of 59 cases, six stages and the wording of every document the change touches."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds: its listed code passes 146 new tests stage by stage, the contract suite now also suits a store that changes threads, and cancelled reads, entries written during a scan and out-of-range times each have a test."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The change adds one public package to the core module, no new dependency and nothing published, and what it leaves goes to typed settings (#70), subscriptions and erasure (#71) and the SQLite storage (#6)."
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
      "label": "Branch `feat/issue-69-keyed-stores` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s1 done; s2 current: Stored values"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s2 done; s3 current: Stores and contract"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s3 done; s4 current: Gate, smoke and load"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s4 done; s5 current: Documents"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "s5 done; s6 current: Proof"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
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
      "label": "Correction: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 3: changes requested, 5 findings (1 minor, 4 other; 4 test, 1 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Halted at Correction: waiting on you (which of the remaining test findings to close)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: 0 of 7 stages done"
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
      "label": "Document: 5 of 7 stages done"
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
      "label": "Landed in PR #84, merge beedfda",
      "ref": "PR #84"
    }
  ],
  "rows": [
    {
      "id": "storage-exception",
      "group": "Code",
      "name": "`StorageException` and its six kinds",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "No failure kind says what went wrong in a store. The failure base has landed with one kind under it, for text that cannot be read, so a caller could not tell a missing row from a busy store. In the earlier code a write that fails prints a stack trace, and the caller is told nothing.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt:23` — the open base every failure kind extends",
          "`legacy/src/main/kotlin/bottools/dataprocessing/BaseXMLReader.kt:179` — a write that catches its own failure and prints it",
          "`../architecture.md:640` — the six kinds, what each means and what each carries"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "six-open-kinds",
          "name": "An abstract `StorageException` with six open kinds: `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`",
          "verdict": "accepted",
          "why": "A caller branches on the six with an `else`, and stays correct when another module's store adds a kind under one of them.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "sealed-kinds",
          "name": "A sealed `StorageException`",
          "verdict": "declined",
          "why": "Another module's store could add no kind, and each new kind would break an exhaustive `when`.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "retryable-property",
          "name": "A property that says whether a failure can be retried",
          "verdict": "declined",
          "why": "`Busy` is the one transient kind, so the type already says it.",
          "source": "../research/storage-port-shapes.md §6.5",
          "link": "../research/storage-port-shapes.md#65-failure-kinds"
        },
        {
          "id": "key-text-in-failure",
          "name": "The key's text in a failure, to say which row was meant",
          "verdict": "declined",
          "why": "A key can hold a secret, such as a feed's address with credentials in it. A kind names the dataset instead.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "wrap-the-callers-exception",
          "name": "A caller's own exception wrapped in `Unexpected`",
          "verdict": "declined",
          "why": "A bug in the caller's code would read as a fault of the store.",
          "source": "../research/storage-port-shapes.md §5",
          "link": "../research/storage-port-shapes.md#5-pitfalls-and-regrets"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`StorageException` is abstract with an internal constructor, and its six kinds are open: `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`.",
            "ref": "plan.md#53-the-failure-kinds",
            "excerpt": {
              "ref": "plan.md#53-the-failure-kinds",
              "heading": "5.3 The failure kinds",
              "paragraph": "`StorageException` is abstract with an `internal` constructor, so only this library adds a kind directly under it. · The six are open, so a store refines one of them, and a caller branches on the six with an `else`. · Each kind can carry a cause, and `Unexpected` always does. · Every kind is stackless, as every `BotToolsException` is. · `Conflict` and `Corrupt` refuse a blank text. · No message and no property holds a stored text. A cause's own message is the lower layer's. · Through `InMemoryStorage` only `NotFound` can be met.",
              "hash": "83e206f189e5"
            }
          },
          {
            "text": "No message and no property of a failure holds a stored text.",
            "ref": "plan.md#53-the-failure-kinds",
            "excerpt": {
              "ref": "plan.md#53-the-failure-kinds",
              "heading": "5.3 The failure kinds",
              "paragraph": "`StorageException` is abstract with an `internal` constructor, so only this library adds a kind directly under it. · The six are open, so a store refines one of them, and a caller branches on the six with an `else`. · Each kind can carry a cause, and `Unexpected` always does. · Every kind is stackless, as every `BotToolsException` is. · `Conflict` and `Corrupt` refuse a blank text. · No message and no property holds a stored text. A cause's own message is the lower layer's. · Through `InMemoryStorage` only `NotFound` can be met.",
              "hash": "83e206f189e5"
            }
          }
        ],
        "defense": "A caller of any store has to tell a miss from a store that is busy, and both from data that cannot be read, so each is a kind of its own under one base. Only this library adds a kind directly under the base, while another module's store refines one of the six; a caller that branches on the six stays right. A key can hold a secret, so a failure names the set of data and never the text.",
        "steps": [
          {
            "id": "s1.kinds",
            "what": "Add `StorageException`, abstract and with an internal constructor, and its six open kinds, each with the properties it carries and an optional cause; `Conflict` and `Corrupt` refuse a blank text.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StorageException.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-datasetnamekt-and-storageexceptionkt"
          },
          {
            "id": "s1.cases",
            "what": "Test the kinds and pin the message of each.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StorageExceptionTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#83-component-set"
          },
          {
            "id": "s4.load",
            "what": "Show that no refusal and no miss holds the text it is about.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `StorageExceptionTest` (new): each kind is a stackless `BotToolsException` that keeps its cause and its properties, and a store's own kind is met as the one it refines",
          "deterministic — `StorageNamesDeterministicTest` (new): the message of each kind",
          "nonfunctional — `StoredValuesNonFunctionalTest` (new): no refusal and no miss holds the text it is about"
        ],
        "risks": [
          "`InMemoryStorage` returns `NotFound` alone, so the other five kinds are tested here as types and raised first by the SQLite storage (#6)",
          "A cause's own message is the lower layer's, and this rule does not reach it"
        ],
        "source": "plan.md §5.3, §6.2, §8.3, §8.4",
        "link": "plan.md#53-the-failure-kinds"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StorageException.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StorageExceptionTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
        ],
        "statements": [
          {
            "text": "`StorageException` was built abstract with an internal constructor, over six open kinds: `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`.",
            "state": "as-planned"
          },
          {
            "text": "The messages were built from constant text and fields that hold no stored text. A test shows that no refused text and no missed key appears in the failure about it; a cause keeps the message of the layer below.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The gating set also reads how long the call waited from a `Busy` failure.",
            "why": "With the plan's four smoke cases alone, a break in this part would pass the gating set.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "The gating set also reads what the other failure kinds carry, `Conflict`, `SchemaTooNew`, `Corrupt` and `Unexpected`, and checks that a blank reason and a blank detail are refused.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "The gating set also checks that a miss in each of the four stores, a `NotFound`, names the dataset it was looked for in.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          }
        ]
      }
    },
    {
      "id": "data-set-name",
      "group": "Code",
      "name": "`DataSetName`, the name of a stored dataset",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "No type names a dataset. A failure has to say which store missed without quoting the key, and the later erasure report has to count by a name that means the same in memory and in SQLite. The names' validator is ready for it: it takes a bound from its caller.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt:59` — the names' validator, which takes the longest length from its caller",
          "`../66-ids-and-names/consequences.md:138` — what the names leave to this unit: a bound of at least 67, so that `kv.` fits before a plugin id of 64 characters",
          "`../architecture.md:625` — the dataset names, and why they are never table names"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "logical-name",
          "name": "`DataSetName`, a logical name in the names' grammar with a longer bound",
          "verdict": "accepted",
          "why": "It means the same in every store, survives a table's renaming, and fits `kv.` before any `PluginId`.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "table-names",
          "name": "The names of tables",
          "verdict": "declined",
          "why": "An in-memory store has none, and a migration would rename what a person sees.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`DataSetName` uses the names' grammar with a bound of 67 characters, so every plugin has a dataset.",
            "ref": "plan.md#54-names-keys-and-values",
            "excerpt": {
              "ref": "plan.md#54-names-keys-and-values",
              "heading": "5.4 Names, keys and values",
              "paragraph": "`DataSetName` is the logical name of a set of stored data, never a table's name, so a name a person sees survives a table's renaming. It uses the names' grammar at a bound of 67 characters, 64 plus `kv.`, so every `PluginId` has a dataset. The constructor serves literals and `parse` serves data. The names are `core.account_links`, `core.guild_settings`, `core.job_states` and `kv.<pluginId>`, and they are ordered by their text.",
              "hash": "690423d2c78d"
            }
          },
          {
            "text": "Job states are the dataset `core.job_states`.",
            "ref": "plan.md#54-names-keys-and-values",
            "excerpt": {
              "ref": "plan.md#54-names-keys-and-values",
              "heading": "5.4 Names, keys and values",
              "paragraph": "`DataSetName` is the logical name of a set of stored data, never a table's name, so a name a person sees survives a table's renaming. It uses the names' grammar at a bound of 67 characters, 64 plus `kv.`, so every `PluginId` has a dataset. The constructor serves literals and `parse` serves data. The names are `core.account_links`, `core.guild_settings`, `core.job_states` and `kv.<pluginId>`, and they are ordered by their text.",
              "hash": "690423d2c78d"
            }
          }
        ],
        "defense": "A failure and a later erasure report both name a set of data to a person, so the name is a logical one that no table's renaming moves. It takes the names' own grammar and validator, with room for `kv.` before the longest plugin id, so there is one rule for every name. The job states needed a name too, for the miss of a job that never ran.",
        "steps": [
          {
            "id": "s1.names",
            "what": "Add `DataSetName` over the names' validator at a bound of 67, with the constants for links, settings and job states, `ofPlugin` and `parse`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DataSetName.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-datasetnamekt-and-storageexceptionkt"
          },
          {
            "id": "s1.cases",
            "what": "Test the bound, the one rule of constructor and `parse`, the order, and the names' texts.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/DataSetNameTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#83-component-set"
          }
        ],
        "tests": [
          "component — `DataSetNameTest` (new): the longest plugin id has a dataset, and the constructor and `parse` hold one rule",
          "deterministic — `StorageNamesDeterministicTest` (new): the datasets' names and the phrase of a refused one"
        ],
        "risks": [
          "Later releases read these names, so they are fixed for good before the first release"
        ],
        "source": "plan.md §5.4, §6.2, §8.3, §9",
        "link": "plan.md#54-names-keys-and-values"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`DataSetName` was built as a comparable value class over the names' own validator, `NameSyntax`, with a bound of 67 characters: the names' 64 and the prefix `kv.`. A test gave a plugin id of 64 characters its dataset.",
            "state": "as-planned"
          },
          {
            "text": "`DataSetName.JobStates` was given the name `core.job_states`, beside `core.account_links` and `core.guild_settings`, and a test pins all three.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/DataSetName.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/DataSetNameTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
        ],
        "changes": [
          {
            "what": "`StorageNamesDeterministicTest` has two cases beyond the plan's: the texts `DataSetName.parse` reads and refuses, names of 67 and of 68 characters among them, and the order of names.",
            "why": "It is a pure function of its input, and the deterministic set pins such functions at their edges.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-deterministic-set-has-five-more-cases-in-two-new-classes-and-one-that-the-plan-lists"
          },
          {
            "what": "The gating set also makes a plugin's dataset name and reads it from text.",
            "why": "With the plan's four smoke cases alone, a break in this part would pass the gating set.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "The gating set also sorts and prints the three constant names, `core.account_links`, `core.guild_settings` and `core.job_states`.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          }
        ]
      }
    },
    {
      "id": "paging-contract",
      "group": "Code",
      "name": "The paging contract",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing says how a long list is read in parts. Reading by offset skips rows when the caller's own work changes the list, and Kotlin and SQLite put some characters in a different order, so two stores could split the same data differently.",
        "evidence": [
          "`../research/storage-port-shapes.md:65` — paging by offset skips rows when the scan itself changes the filter",
          "`../research/storage-port-shapes.md:179` — text order differs between Kotlin and SQLite outside the Basic Multilingual Plane",
          "`../architecture.md:576` — the contract: an exclusive position, a limit and a pinned order"
        ],
        "source": "../research/storage-port-shapes.md §6.1",
        "link": "../research/storage-port-shapes.md#61-paging"
      },
      "options": [
        {
          "id": "after-and-limit",
          "name": "`after`, an exclusive position built from the last element, and `limit`",
          "verdict": "accepted",
          "why": "The position needs no encoding and works after a restart. A page shorter than `limit` is the last, and the order is pinned: ids by their stored number, instants by the millisecond, text by its UTF-8 bytes.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "offset",
          "name": "An offset and a limit",
          "verdict": "declined",
          "why": "A row that leaves the list during a scan shifts the others, and the next page skips some.",
          "source": "../research/storage-port-shapes.md §6.1",
          "link": "../research/storage-port-shapes.md#61-paging"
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
          "id": "limit-as-a-failure",
          "name": "A limit out of range returned as a failure",
          "verdict": "declined",
          "why": "It is a mistake in the caller's code, so it throws as a broken precondition.",
          "source": "../research/storage-port-shapes.md §6.1",
          "link": "../research/storage-port-shapes.md#61-paging"
        },
        {
          "id": "flow-members",
          "name": "`Flow` helpers as members of the ports",
          "verdict": "declined",
          "why": "Implementations could then diverge. They are extension functions, and come with #71.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A page takes a `limit` from 1 to 1000 and an exclusive `after`, the key of the last entry received.",
            "ref": "plan.md#56-order-and-pages",
            "excerpt": {
              "ref": "plan.md#56-order-and-pages",
              "heading": "5.6 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, so an id with the highest bit set comes first. · An id the owner lacks counts as `0`, which no id is, and that is how the parent architecture's tables store it. · Texts are ordered by their UTF-8 bytes, each taken as unsigned, which for the names' ASCII text is their own order.",
              "hash": "c523e68f368b"
            }
          },
          {
            "text": "A position from another plugin's or guild's scan is refused with `IllegalArgumentException`.",
            "ref": "plan.md#56-order-and-pages",
            "excerpt": {
              "ref": "plan.md#56-order-and-pages",
              "heading": "5.6 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, so an id with the highest bit set comes first. · An id the owner lacks counts as `0`, which no id is, and that is how the parent architecture's tables store it. · Texts are ordered by their UTF-8 bytes, each taken as unsigned, which for the names' ASCII text is their own order.",
              "hash": "c523e68f368b"
            }
          },
          {
            "text": "There is no page type and no token.",
            "ref": "plan.md#56-order-and-pages",
            "excerpt": {
              "ref": "plan.md#56-order-and-pages",
              "heading": "5.6 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, so an id with the highest bit set comes first. · An id the owner lacks counts as `0`, which no id is, and that is how the parent architecture's tables store it. · Texts are ordered by their UTF-8 bytes, each taken as unsigned, which for the names' ASCII text is their own order.",
              "hash": "c523e68f368b"
            }
          }
        ],
        "defense": "A scan goes on after the last key it received, so it works after a restart and skips nothing when that entry is gone meanwhile. The order is the one a store over SQLite has by default: ids by their signed number, and texts by their UTF-8 bytes. A position from another scan is a mistake in the caller's code, so it is refused as a wrong limit is.",
        "steps": [
          {
            "id": "s3.ports",
            "what": "Add `MAX_PAGE_LIMIT` and the internal check of a limit, and give the two scans of `PluginKvStore` their `after` and `limit`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/Paging.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-pagingkt-and-the-four-stores"
          },
          {
            "id": "s3.suite",
            "what": "State the order and the pages as cases of the suite: full and short pages, an entry gone or written during a scan, and each refusal.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/ContractSupport.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          },
          {
            "id": "s4.load",
            "what": "Compare the cost of a page in a small and a large store.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `PluginKvStoreContract` (new, in the test fixtures), run by `InMemoryPluginKvStoreTest` and `SuspendingPluginKvStoreTest`: the order of both scans, every page size, and the refused limits and positions"
        ],
        "risks": [
          "A page is one step and a scan is no snapshot: an entry written between two pages is met only when it comes after the position",
          "That SQLite keeps this order as it stands rests on its sources, not on a run; the SQLite storage (#6) settles it"
        ],
        "source": "plan.md §5.6, §6.6, §8.2, §9",
        "link": "plan.md#56-order-and-pages"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/Paging.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/ContractSupport.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/PageLimitDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
        ],
        "statements": [
          {
            "text": "The two scans of `PluginKvStore` were built with a `limit` from 1 to `MAX_PAGE_LIMIT`, which is 1000, and an exclusive `after`, the key of the last entry received. A scan goes on after an entry that is gone.",
            "state": "as-planned"
          },
          {
            "text": "A position from another plugin's or guild's scan was made an `IllegalArgumentException`, as a limit out of range is, and the suite checks each refusal.",
            "state": "as-planned"
          },
          {
            "text": "A page was built as a plain list of `KvEntry`, with no page type and no token.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`PageLimitDeterministicTest`, a class the plan does not list, has one case: a limit of 1 and of 1000 is accepted, and 0 and 1001 are refused with their message.",
            "why": "It is a pure function of its input, and the deterministic set pins such functions at their edges.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-deterministic-set-has-five-more-cases-in-two-new-classes-and-one-that-the-plan-lists"
          },
          {
            "what": "The gating set also gives a scan a limit of 0, which it refuses.",
            "why": "With the plan's four smoke cases alone, a break in this part would pass the gating set.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "The gating set also reads a page with a limit of `MAX_PAGE_LIMIT`, its entries in order.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "`PluginKvStoreContract` also holds a guild's scan to what the plan's cases hold a plugin's scan to: it goes on after an entry that is gone, it meets an entry written during the scan after its position, and a page it returned does not change with a later write.",
            "why": "A store can read a guild's page by another query than a plugin's, so a break in one of them does not show in the other.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#three-contracts-have-more-cases"
          },
          {
            "what": "The gating set also reads on from a position in a plugin's scan and in a guild's, up to the limit, and a guild's scan stops at the guild's last entry.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          }
        ]
      }
    },
    {
      "id": "guild-setting-store",
      "group": "Code",
      "name": "`GuildSettingStore`, a guild's settings",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "risk",
        "summary": "A guild's settings have no store in the built modules. The earlier code keeps them in a file under the guild's name, so a renamed guild's settings are no longer found, and any text can be a setting's key.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/dataprocessing/KotGDP.kt:94` — a guild's file, found by the guild's name",
          "`legacy/src/main/kotlin/bottools/dataprocessing/KotGDP.kt:103` — a value set as plain text on an XML node",
          "`../architecture.md:571` — the port's key and its operations"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "text-by-guild-and-key",
          "name": "A port that keeps encoded text by guild and `SettingKey`: read, set, clear, and all settings of a guild",
          "verdict": "accepted",
          "why": "The port never learns a setting's type, so a new setting changes no store. Setting a value writes over the old one.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "typed-settings-in-the-port",
          "name": "Typed settings in the port itself",
          "verdict": "declined",
          "why": "Typed access is a set of extension functions over the port, and comes with #70.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "paged-settings",
          "name": "A guild's settings read in pages",
          "verdict": "declined",
          "why": "The number of settings a guild can hold is bounded, so one read returns them all.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "setting-update",
          "name": "An `update` on settings",
          "verdict": "declined",
          "why": "A setting is replaced whole, so a plain write is enough.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "removal-fails-on-a-miss",
          "name": "A removal that fails with `NotFound` when nothing was there",
          "verdict": "declined",
          "why": "Nothing to remove is no failure: the call succeeds either way, and its value says which it was. The same holds for every store.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-rules-that-hold-for-every-store"
        },
        {
          "id": "removal-says-nothing",
          "name": "A removal that returns `Result<Unit>`",
          "verdict": "declined",
          "why": "The caller could not tell whether there was anything to remove.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-rules-that-hold-for-every-store"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`clear` returns `Result<Boolean>`: `true` when a setting was removed, `false` when none was there.",
            "ref": "plan.md#52-rules-that-hold-for-every-store",
            "excerpt": {
              "ref": "plan.md#52-rules-that-hold-for-every-store",
              "heading": "5.2 Rules that hold for every store",
              "paragraph": "A call is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any thread. · A miss. Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing in it is an empty list and a success. · A write creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`. · A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was there. The removals are `unlink`, both `clear`s and `remove`. · Texts. A …",
              "hash": "1bfc5a9aeb95"
            }
          },
          {
            "text": "A setting's value has no length limit and may be empty.",
            "ref": "plan.md#52-rules-that-hold-for-every-store",
            "excerpt": {
              "ref": "plan.md#52-rules-that-hold-for-every-store",
              "heading": "5.2 Rules that hold for every store",
              "paragraph": "A call is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any thread. · A miss. Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing in it is an empty list and a success. · A write creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`. · A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was there. The removals are `unlink`, both `clear`s and `remove`. · Texts. A …",
              "hash": "1bfc5a9aeb95"
            }
          },
          {
            "text": "`settingsOf` returns all of a guild's settings at once, by key.",
            "ref": "plan.md#56-order-and-pages",
            "excerpt": {
              "ref": "plan.md#56-order-and-pages",
              "heading": "5.6 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, so an id with the highest bit set comes first. · An id the owner lacks counts as `0`, which no id is, and that is how the parent architecture's tables store it. · Texts are ordered by their UTF-8 bytes, each taken as unsigned, which for the names' ASCII text is their own order.",
              "hash": "c523e68f368b"
            }
          }
        ],
        "defense": "The store keeps text by guild and key and never learns what a setting means, so typed access can come on top of it (#70). A guild is found by its id, so a renamed guild keeps its settings. A clear succeeds either way and says whether there was anything to clear, as every removal does.",
        "steps": [
          {
            "id": "s2.values",
            "what": "Add `GuildSetting`, which checks its value when it is made and leaves it out of `toString`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSetting.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-accountlinkkt-guildsettingkt-and-jobstatekt"
          },
          {
            "id": "s3.ports",
            "what": "Add the interface with `read`, `set`, `clear` and `settingsOf`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSettingStore.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-pagingkt-and-the-four-stores"
          },
          {
            "id": "s3.suite",
            "what": "State its contract as ten cases.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/GuildSettingStoreContract.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          }
        ],
        "tests": [
          "component — `GuildSettingStoreContract` (new, in the test fixtures), run by `InMemoryGuildSettingStoreTest` and `SuspendingGuildSettingStoreTest`",
          "component — `StoredValuesTest` (new): equality, and the texts a setting refuses",
          "gating — `InMemoryStorageGatingTest` (new): a setting is stored, read and cleared"
        ],
        "risks": [
          "`TextCodecs.text` accepts U+0000 and an unpaired surrogate, which `set` refuses with a throw; the typed settings (#70) decide how such an input is reported"
        ],
        "source": "plan.md §5.2, §6.4, §6.6, §8.2, §9",
        "link": "plan.md#66-pagingkt-and-the-four-stores"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSetting.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSettingStore.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/GuildSettingStoreContract.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingGuildSettingStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
        ],
        "statements": [
          {
            "text": "`GuildSettingStore.clear` was built to return `Result<Boolean>`, and a case of the suite checks both answers and that every other setting stays.",
            "state": "as-planned"
          },
          {
            "text": "`GuildSetting` was built with no length limit on its value. The suite reads back an empty value and a long one as they were given.",
            "state": "as-planned"
          },
          {
            "text": "`settingsOf` was built to return a guild's settings in one list, in the order of their keys, and an empty list for a guild without any.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`GuildSettingStoreContract` has a case beyond the plan's: `clear` for a guild that never had a setting succeeds with `false`.",
            "why": "The plan's cases remove from a guild, a user or a plugin that was written before, and `InMemoryStorage` has another path for one that never was.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#three-contracts-have-more-cases"
          },
          {
            "what": "The gating set also lists a guild's settings, through `settingsOf`, and gives the store a value that holds U+0000, which it refuses.",
            "why": "With the plan's four smoke cases alone, a break in this part would pass the gating set.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "`StoredValuesTest` also compares the whole printed form of `GuildSetting`, which leaves out the value.",
            "why": "The plan's test shows that no stored text is printed, which a printed form that says nothing would pass too.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-values-component-test-has-one-more-case"
          },
          {
            "what": "The gating set also checks that two equal `GuildSetting` values are equal and that neither prints its value.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "The gating set also checks that two `GuildSetting` values that differ in their text are not equal.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          }
        ]
      }
    },
    {
      "id": "plugin-kv-store",
      "group": "Code",
      "name": "`PluginKvStore`, a plugin's own data, with `update`",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "A plugin has nowhere to keep data of its own, and nothing lets it change a stored value safely. Reading a value and writing it back in two calls loses one of two changes made at the same time.",
        "evidence": [
          "`../architecture.md:573` — the port's key and its operations",
          "`../architecture.md:596` — what `update` promises",
          "`../research/storage-port-shapes.md:90` — comparable operations let the caller's exception through, and differ on whether the function may run twice"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "kv-with-update",
          "name": "A port keyed by plugin, owner and key, with `update` and paged reads by plugin and by guild",
          "verdict": "accepted",
          "why": "`update` reads, transforms and writes as one unit of work. The transform cannot suspend and is never run again; if it throws, nothing is written and the exception reaches the caller. The owner is one of four cases, global, guild, user or member, which is what the stored ids can say.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports",
          "signature": "update(key, transform: (String?) -> String): Result<String>"
        },
        {
          "id": "transform-may-rerun",
          "name": "A transform that may run again when two updates meet",
          "verdict": "declined",
          "why": "Side effects in it would happen twice, and neither store needs it.",
          "source": "../research/storage-port-shapes.md §5",
          "link": "../research/storage-port-shapes.md#5-pitfalls-and-regrets"
        },
        {
          "id": "null-removes",
          "name": "A transform that removes the entry by returning `null`",
          "verdict": "declined",
          "why": "Removing an entry is `remove`, an operation of its own.",
          "source": "../research/storage-port-shapes.md §6.2",
          "link": "../research/storage-port-shapes.md#62-update"
        },
        {
          "id": "keys-as-names",
          "name": "Keys held to the names' grammar",
          "verdict": "declined",
          "why": "A plugin's keys hold ids. A key is free text with a length bound.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "longer-keys",
          "name": "Keys and accounts of up to 2,048 characters",
          "verdict": "declined",
          "why": "256 are taken to be enough. The bound can be raised in a later release, which refuses nothing accepted before, and never lowered.",
          "source": "plan.md §3, §9",
          "link": "plan.md#3-assumptions"
        },
        {
          "id": "unchecked-text",
          "name": "Texts stored with no check of their characters",
          "verdict": "declined",
          "why": "A store could not be relied on to return a text with U+0000 or an unpaired surrogate as it was given, and two broken texts could become one.",
          "source": "plan.md §5.2, §2.2",
          "link": "plan.md#52-rules-that-hold-for-every-store"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`update` runs its transform at most once and never retries it.",
            "ref": "plan.md#57-update",
            "excerpt": {
              "ref": "plan.md#57-update",
              "heading": "5.7 `update`",
              "paragraph": "`update(key, transform: (String?) -> String): Result<String>` gives the transform the stored value or `null`, stores what it returns and returns that.",
              "hash": "2fe5ddd37f49"
            }
          },
          {
            "text": "A key's text is free text of 1 to 256 characters, counted as Unicode code points.",
            "ref": "plan.md#52-rules-that-hold-for-every-store",
            "excerpt": {
              "ref": "plan.md#52-rules-that-hold-for-every-store",
              "heading": "5.2 Rules that hold for every store",
              "paragraph": "A call is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any thread. · A miss. Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing in it is an empty list and a success. · A write creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`. · A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was there. The removals are `unlink`, both `clear`s and `remove`. · Texts. A …",
              "hash": "1bfc5a9aeb95"
            }
          },
          {
            "text": "An entry belongs to the plugin as a whole, to a guild, to a user or to a member of a guild.",
            "ref": "plan.md#54-names-keys-and-values",
            "excerpt": {
              "ref": "plan.md#54-names-keys-and-values",
              "heading": "5.4 Names, keys and values",
              "paragraph": "`DataSetName` is the logical name of a set of stored data, never a table's name, so a name a person sees survives a table's renaming. It uses the names' grammar at a bound of 67 characters, 64 plus `kv.`, so every `PluginId` has a dataset. The constructor serves literals and `parse` serves data. The names are `core.account_links`, `core.guild_settings`, `core.job_states` and `kv.<pluginId>`, and they are ordered by their text.",
              "hash": "690423d2c78d"
            }
          },
          {
            "text": "Two paged scans read a plugin's entries, over all its owners or for one guild and its members.",
            "ref": "plan.md#56-order-and-pages",
            "excerpt": {
              "ref": "plan.md#56-order-and-pages",
              "heading": "5.6 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, so an id with the highest bit set comes first. · An id the owner lacks counts as `0`, which no id is, and that is how the parent architecture's tables store it. · Texts are ordered by their UTF-8 bytes, each taken as unsigned, which for the names' ASCII text is their own order.",
              "hash": "c523e68f368b"
            }
          },
          {
            "text": "`remove` returns `Result<Boolean>`: `true` when an entry was removed, `false` when none was there.",
            "ref": "plan.md#52-rules-that-hold-for-every-store",
            "excerpt": {
              "ref": "plan.md#52-rules-that-hold-for-every-store",
              "heading": "5.2 Rules that hold for every store",
              "paragraph": "A call is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any thread. · A miss. Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing in it is an empty list and a success. · A write creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`. · A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was there. The removals are `unlink`, both `clear`s and `remove`. · Texts. A …",
              "hash": "1bfc5a9aeb95"
            }
          }
        ],
        "defense": "`update` reads and writes in one step, so two changes made at the same time both count, and a transform that throws leaves the entry as it was. A plugin's keys hold ids, so a key is free text; it can hold a secret, so it is never printed. The value types check their own text, so no store has to repeat the rule.",
        "steps": [
          {
            "id": "s2.text",
            "what": "Add the internal rule for stored texts: no U+0000, no unpaired surrogate, and 1 to 256 characters for a key.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-storedtextkt-and-recordedtimekt"
          },
          {
            "id": "s2.values",
            "what": "Add the four owners, the key and the entry.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvOwner.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvKey.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvEntry.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-kvownerkt-kvkeykt-and-kventrykt"
          },
          {
            "id": "s2.checks",
            "what": "Test the text rule at its bounds, and the value types.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#84-deterministic-set"
          },
          {
            "id": "s3.ports",
            "what": "Add the interface with `read`, `put`, `remove`, `update` and the two scans.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-pagingkt-and-the-four-stores"
          },
          {
            "id": "s3.suite",
            "what": "State its contract as 21 cases, concurrent updates among them.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          }
        ],
        "tests": [
          "component — `PluginKvStoreContract` (new, in the test fixtures), run by `InMemoryPluginKvStoreTest` and `SuspendingPluginKvStoreTest`",
          "deterministic — `StoredTextDeterministicTest` (new): which texts can be stored, and a key's length in characters",
          "component — `StoredValuesTest` (new): equality and the refused texts",
          "gating — `InMemoryStorageGatingTest` (new): an entry is stored, updated, listed and removed",
          "nonfunctional — `StoredValuesNonFunctionalTest` (new): no value prints a stored text"
        ],
        "risks": [
          "A slow transform holds up every other call, and a call on the store from inside one is unsupported and not detected",
          "The bound of 256 characters can be raised later and never lowered",
          "A failed write can pass unnoticed: the compiler does not flag an ignored `Result`"
        ],
        "source": "plan.md §5.2, §5.4, §5.7, §6.3, §6.5, §6.6, §8.2, §9",
        "link": "plan.md#57-update"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvOwner.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvKey.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvEntry.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingPluginKvStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
        ],
        "statements": [
          {
            "text": "`update` was built to run its transform at most once, with no retry. The suite makes updates at once and checks that each ran its transform once, on what the one before it stored; a transform that throws writes nothing.",
            "state": "as-planned"
          },
          {
            "text": "`KvKey` was built to take a text of 1 to 256 characters, counted as Unicode code points, by the one rule for stored texts, `StoredText`.",
            "state": "as-planned"
          },
          {
            "text": "`KvOwner` was built with its four cases: the plugin as a whole, a guild, a user and a member of a guild. One text under each owner is an entry of its own.",
            "state": "as-planned"
          },
          {
            "text": "The two paged scans were built as `entriesOfPlugin`, over all of a plugin's owners, and `entriesOfGuild`, for one guild and its members.",
            "state": "as-planned"
          },
          {
            "text": "`remove` was built to return `Result<Boolean>`, and a case of the suite checks both answers and that every other entry stays.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`PluginKvStoreContract` was given a case beyond the plan's: `remove` for a plugin that never had an entry succeeds with `false`.",
            "why": "The plan's cases remove from a guild, a user or a plugin that was written before, and `InMemoryStorage` has another path for one that never was.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#three-contracts-have-more-cases"
          },
          {
            "what": "The gating set also lists a guild's entries, through `entriesOfGuild`, and gives a key an empty text, which it refuses.",
            "why": "With the plan's four smoke cases alone, a break in this part would pass the gating set.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "`StoredValuesTest` also compares the whole printed form of `KvKey`, `KvEntry` and the three owners that hold an id; the key's text and the entry's value are left out.",
            "why": "The plan's test shows that no stored text is printed, which a printed form that says nothing would pass too.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-values-component-test-has-one-more-case"
          },
          {
            "what": "The gating set also stores an entry for each of the four cases of `KvOwner` and reads them back in order, and checks that `KvKey` and `KvEntry` are equal by what they hold and print no stored text.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "`PluginKvStoreContract` was given three more cases, for a guild's scan: four beyond the plan's, and 25 in all.",
            "why": "A store can read a guild's page by another query than a plugin's, so a break in one of them does not show in the other.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#three-contracts-have-more-cases"
          },
          {
            "what": "The gating set also checks that two `KvKey` or `KvEntry` values that differ in their text are not equal, and that two values of `KvOwner` are equal only when they are the same owner.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          }
        ]
      }
    },
    {
      "id": "job-state-store",
      "group": "Code",
      "name": "`JobStateStore`, where a background job stands",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing remembers a background job between two runs of the bot. After a restart a job could not know when it is next due, where it stopped or how often it has failed.",
        "evidence": [
          "`../architecture.md:572` — the port's key and its operations",
          "`../../research/bot-runtime-design.md:107` — the state a job keeps: its next due time, last start, last success, failures in a row and a cursor",
          "`../architecture.md:633` — how a time that may not have happened yet is written"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "named-transitions",
          "name": "A port keyed by `JobId` with named transitions: `recordStart`, `recordSuccess`, `recordFailure` and clear",
          "verdict": "accepted",
          "why": "Each transition is one unit of work. `recordFailure` returns the updated state, so the caller learns the count of failures without a second read.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "job-update",
          "name": "A general `update` on job state",
          "verdict": "declined",
          "why": "The transitions are known, and a named one says what happened.",
          "source": "../research/storage-port-shapes.md §6.2",
          "link": "../research/storage-port-shapes.md#62-update"
        },
        {
          "id": "nullable-times",
          "name": "`Instant?` for a time that may not have happened yet",
          "verdict": "declined",
          "why": "Absence is a case of its own: a closed value of two cases says it.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "java-time",
          "name": "`java.time` for instants",
          "verdict": "declined",
          "why": "The runtime and the test scheduler measure time with `kotlin.time`, so every such seam would need a conversion.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "clock-in-the-store",
          "name": "A clock inside the store",
          "verdict": "declined",
          "why": "Every call takes the time as `now`, so a test needs no clock.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "failure-without-due-time",
          "name": "A failure recorded with the due time left as it was",
          "verdict": "declined",
          "why": "A bot that restarts would run the job at once instead of waiting out the delay after the failure.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-job-states",
          "signature": "recordFailure(job): Result<JobState>"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`recordFailure(job, nextDueAt)` stores the next due time together with the failure.",
            "ref": "plan.md#55-job-states",
            "excerpt": {
              "ref": "plan.md#55-job-states",
              "heading": "5.5 Job states",
              "paragraph": "A `JobState` is what a store keeps about one background job: when it is due next, when it last started and last succeeded, how many failures it has had since that success, and a cursor the job gives meaning to, such as how far it has read.",
              "hash": "b1c4e709b23b"
            }
          },
          {
            "text": "`recordFailure` returns the updated state, so the caller reads the count of failures without a second call.",
            "ref": "plan.md#55-job-states",
            "excerpt": {
              "ref": "plan.md#55-job-states",
              "heading": "5.5 Job states",
              "paragraph": "A `JobState` is what a store keeps about one background job: when it is due next, when it last started and last succeeded, how many failures it has had since that success, and a cursor the job gives meaning to, such as how far it has read.",
              "hash": "b1c4e709b23b"
            }
          },
          {
            "text": "A time that may not have happened yet is a `RecordedTime`, never a nullable `Instant`.",
            "ref": "plan.md#54-names-keys-and-values",
            "excerpt": {
              "ref": "plan.md#54-names-keys-and-values",
              "heading": "5.4 Names, keys and values",
              "paragraph": "`DataSetName` is the logical name of a set of stored data, never a table's name, so a name a person sees survives a table's renaming. It uses the names' grammar at a bound of 67 characters, 64 plus `kv.`, so every `PluginId` has a dataset. The constructor serves literals and `parse` serves data. The names are `core.account_links`, `core.guild_settings`, `core.job_states` and `kv.<pluginId>`, and they are ordered by their text.",
              "hash": "690423d2c78d"
            }
          },
          {
            "text": "`clear` returns `Result<Boolean>`: `true` when a state was removed, `false` when none was there.",
            "ref": "plan.md#52-rules-that-hold-for-every-store",
            "excerpt": {
              "ref": "plan.md#52-rules-that-hold-for-every-store",
              "heading": "5.2 Rules that hold for every store",
              "paragraph": "A call is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any thread. · A miss. Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing in it is an empty list and a success. · A write creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`. · A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was there. The removals are `unlink`, both `clear`s and `remove`. · Texts. A …",
              "hash": "1bfc5a9aeb95"
            }
          }
        ],
        "defense": "Each transition says what happened to a job and changes only what that means. A failure stores the next due time with it, so a bot that restarts waits out the delay instead of running the job at once. No failure time and no error text is stored.",
        "steps": [
          {
            "id": "s2.values",
            "what": "Add `RecordedTime`, kept in whole milliseconds, and `JobState`, whose count of failures is never negative.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/RecordedTime.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/JobState.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-accountlinkkt-guildsettingkt-and-jobstatekt"
          },
          {
            "id": "s3.ports",
            "what": "Add the interface with `read`, the three records and `clear`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/JobStateStore.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-pagingkt-and-the-four-stores"
          },
          {
            "id": "s3.suite",
            "what": "State its contract as 14 cases: what each record changes and what it leaves, and concurrent failures.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/JobStateStoreContract.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          }
        ],
        "tests": [
          "component — `JobStateStoreContract` (new, in the test fixtures), run by `InMemoryJobStateStoreTest` and `SuspendingJobStateStoreTest`",
          "component — `StoredValuesTest` (new): a recorded time in whole milliseconds, and the nearest one a store can hold",
          "gating — `InMemoryStorageGatingTest` (new): a job's runs are recorded, read and cleared"
        ],
        "risks": [
          "The part of a time below a millisecond is dropped, and a time far out of range stops at the bounds of a `Long` of milliseconds",
          "The store computes no delay: the bot runtime (#7) works out the next due time and passes it in"
        ],
        "source": "plan.md §5.5, §6.3, §6.4, §6.6, §8.2, §9",
        "link": "plan.md#55-job-states"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/RecordedTime.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/JobState.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/JobStateStore.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/JobStateStoreContract.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingJobStateStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/RecordedTimeDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
        ],
        "statements": [
          {
            "text": "`recordFailure(job, nextDueAt)` was built to store the next due time together with the failure, and it keeps the rest of the state.",
            "state": "as-planned"
          },
          {
            "text": "`recordFailure` was built to return the updated `JobState`. The suite records failures at once and checks that each is counted and that each call returns its own count.",
            "state": "as-planned"
          },
          {
            "text": "`RecordedTime` was built as `NotYet` or `At` a time in whole milliseconds, and `JobState` uses it for its due time, its last start and its last success.",
            "state": "as-planned"
          },
          {
            "text": "`clear` was built to return `Result<Boolean>`, and a case of the suite checks both answers and that every other job's state stays.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`RecordedTimeDeterministicTest`, a class the plan does not list, has two cases: `RecordedTime.At` drops the part of a time below a millisecond, and keeps a time beyond a `Long` of milliseconds at its bound.",
            "why": "It is a pure function of its input, and the deterministic set pins such functions at their edges.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-deterministic-set-has-five-more-cases-in-two-new-classes-and-one-that-the-plan-lists"
          },
          {
            "what": "`StoredValuesTest` also compares the whole printed form of `JobState`, which leaves out the cursor, and of `RecordedTime.At`.",
            "why": "The plan's test shows that no stored text is printed, which a printed form that says nothing would pass too.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-values-component-test-has-one-more-case"
          },
          {
            "what": "The gating set also compares a whole `JobState` after a start, with its `RecordedTime` values, checks that a negative count of failures is refused, and that `JobState` is equal by what it holds and prints no cursor.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "The gating set also compares the whole `JobState` after a failure, a success and another failure, and checks that two states that differ in their cursor are not equal, nor `RecordedTime.NotYet` and an `At`.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          }
        ]
      }
    },
    {
      "id": "account-link-store",
      "group": "Code",
      "name": "`AccountLinkStore`, a person's game accounts",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "The link from a person to a game account has no store in the built modules. The earlier commands save a game id as one unvalidated text, and the later trackers need the links of many people for one game in one read.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/GameStatsCommand.kt:61` — a game id kept as the text that was typed",
          "`../architecture.md:569` — the port's key and its operations",
          "`../architecture.md:601` — what a link states, and why no account is unique"
        ],
        "source": "../architecture.md §7.6",
        "link": "../architecture.md#76-storage-ports"
      },
      "options": [
        {
          "id": "link-by-user-and-game",
          "name": "A port keyed by user and game, where `link` writes over an earlier link",
          "verdict": "accepted",
          "why": "One person has one account per game, and the links of a set of people for one game are one read.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "account-unique-per-game",
          "name": "A game account unique per game, a second person's link failing with `Conflict`",
          "verdict": "declined",
          "why": "A link records that an account exists, not who owns it. The importer must also carry over every earlier link, two members with one account included.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "paged-links",
          "name": "Links read in pages",
          "verdict": "declined",
          "why": "The links of one person, and of a given set of people, are bounded.",
          "source": "../architecture.md §7.6",
          "link": "../architecture.md#76-storage-ports"
        },
        {
          "id": "data-classes",
          "name": "The stores' value types as `data class`es",
          "verdict": "declined",
          "why": "A final plain class can gain a property in a feature release. This holds for every value type of the package.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-shape"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`link` creates the link or replaces the one the user has for that game.",
            "ref": "plan.md#52-rules-that-hold-for-every-store",
            "excerpt": {
              "ref": "plan.md#52-rules-that-hold-for-every-store",
              "heading": "5.2 Rules that hold for every store",
              "paragraph": "A call is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any thread. · A miss. Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing in it is an empty list and a success. · A write creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`. · A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was there. The removals are `unlink`, both `clear`s and `remove`. · Texts. A …",
              "hash": "1bfc5a9aeb95"
            }
          },
          {
            "text": "`unlink` returns `Result<Boolean>`: `true` when a link was removed, `false` when none was there.",
            "ref": "plan.md#52-rules-that-hold-for-every-store",
            "excerpt": {
              "ref": "plan.md#52-rules-that-hold-for-every-store",
              "heading": "5.2 Rules that hold for every store",
              "paragraph": "A call is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any thread. · A miss. Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing in it is an empty list and a success. · A write creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`. · A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was there. The removals are `unlink`, both `clear`s and `remove`. · Texts. A …",
              "hash": "1bfc5a9aeb95"
            }
          },
          {
            "text": "An account is 1 to 256 characters, counted as Unicode code points.",
            "ref": "plan.md#52-rules-that-hold-for-every-store",
            "excerpt": {
              "ref": "plan.md#52-rules-that-hold-for-every-store",
              "heading": "5.2 Rules that hold for every store",
              "paragraph": "A call is one complete unit of work: it is applied whole or not at all, and calls may be made at the same time from any thread. · A miss. Reading one thing that is not there is `NotFound`, a job that never ran included. A list or a page with nothing in it is an empty list and a success. · A write creates or replaces, and returns `Result<Unit>`: `link`, `set`, `put`, `recordStart`, `recordSuccess`. · A removal returns `Result<Boolean>`: it succeeds either way, `true` when something was removed and `false` when nothing was there. The removals are `unlink`, both `clear`s and `remove`. · Texts. A …",
              "hash": "1bfc5a9aeb95"
            }
          },
          {
            "text": "`linksFor` returns one link for each user of the set who has one, by user id.",
            "ref": "plan.md#56-order-and-pages",
            "excerpt": {
              "ref": "plan.md#56-order-and-pages",
              "heading": "5.6 Order and pages",
              "paragraph": "Ids are ordered by their signed `Long`, so an id with the highest bit set comes first. · An id the owner lacks counts as `0`, which no id is, and that is how the parent architecture's tables store it. · Texts are ordered by their UTF-8 bytes, each taken as unsigned, which for the names' ASCII text is their own order.",
              "hash": "c523e68f368b"
            }
          }
        ],
        "defense": "One person has one account per game, and a tracker reads the links of many people for one game in one call. Two people can link the same account, because a link records what was linked and proves no ownership. An account can identify a person, so `toString` leaves it out.",
        "steps": [
          {
            "id": "s2.values",
            "what": "Add `AccountLink`, which checks its account when it is made.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/AccountLink.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-accountlinkkt-guildsettingkt-and-jobstatekt"
          },
          {
            "id": "s3.ports",
            "what": "Add the interface with `link`, `unlink`, `read`, `linksOf` and `linksFor`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/AccountLinkStore.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-pagingkt-and-the-four-stores"
          },
          {
            "id": "s3.suite",
            "what": "State its contract as 14 cases, one account linked by two users among them.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/AccountLinkStoreContract.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-the-contract-suite"
          }
        ],
        "tests": [
          "component — `AccountLinkStoreContract` (new, in the test fixtures), run by `InMemoryAccountLinkStoreTest` and `SuspendingAccountLinkStoreTest`",
          "component — `StoredValuesTest` (new): equality, and an account's length",
          "gating — `InMemoryStorageGatingTest` (new): a link is stored, read and removed"
        ],
        "risks": [
          "MagicBot's import has to settle what it does with an earlier account that this rule refuses",
          "That 256 characters fit every provider's form of an account is an assumption until the provider framework (#10) stores one"
        ],
        "source": "plan.md §5.2, §5.6, §6.4, §6.6, §8.2",
        "link": "plan.md#66-pagingkt-and-the-four-stores"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/AccountLink.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/AccountLinkStore.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/AccountLinkStoreContract.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingAccountLinkStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
        ],
        "statements": [
          {
            "text": "`link` was built to create the link or replace the one the user has for that game. The suite also links one account to two users.",
            "state": "as-planned"
          },
          {
            "text": "`unlink` was built to return `Result<Boolean>`, and the suite checks both answers and that every other link stays.",
            "state": "as-planned"
          },
          {
            "text": "`AccountLink` was built to take an account of 1 to 256 characters, counted as Unicode code points, and leaves it out when it is printed.",
            "state": "as-planned"
          },
          {
            "text": "`linksFor` was built to return one link for each user of the set who has one, in the order of the users' ids. It has no page limit, and the suite reads more links than a page holds.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`AccountLinkStoreContract` has a case beyond the plan's: `unlink` for a user who never linked an account succeeds with `false`.",
            "why": "The plan's cases remove from a guild, a user or a plugin that was written before, and `InMemoryStorage` has another path for one that never was.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#three-contracts-have-more-cases"
          },
          {
            "what": "The gating set also lists links, through `linksOf` and `linksFor`.",
            "why": "With the plan's four smoke cases alone, a break in this part would pass the gating set.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "`StoredValuesTest` also compares the whole printed form of `AccountLink`, which leaves out the account.",
            "why": "The plan's test shows that no stored text is printed, which a printed form that says nothing would pass too.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-values-component-test-has-one-more-case"
          },
          {
            "what": "The gating set also checks that two equal `AccountLink` values are equal and that neither prints its account.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "The gating set also checks that two `AccountLink` values that differ in their account are not equal.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          }
        ]
      }
    },
    {
      "id": "in-memory-storage",
      "group": "Code",
      "name": "`InMemoryStorage` over the four ports",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "No implementation of a store exists. Tests, later modules and a bot that needs no durable data would each have to write one, and nothing would show how the contract is meant to be met.",
        "evidence": [
          "`bottools-core/api/bottools-core.api` — the module's public declarations, with no store among them",
          "`../architecture.md:674` — one lock over every store, and what it makes atomic",
          "`../research/storage-port-shapes.md:120` — the compiler refuses a suspension inside a JVM lock"
        ],
        "source": "../architecture.md §7.7",
        "link": "../architecture.md#77-inmemorystorage"
      },
      "options": [
        {
          "id": "one-jvm-lock",
          "name": "One public final class over sorted maps, under one JVM lock with no suspension inside",
          "verdict": "accepted",
          "why": "Each call is one critical section, and the later erasure across stores can be one too. The compiler rejects a suspension inside the lock, so the rule cannot be broken by mistake.",
          "source": "../architecture.md §7.7",
          "link": "../architecture.md#77-inmemorystorage"
        },
        {
          "id": "compare-and-set",
          "name": "Compare-and-set on immutable state",
          "verdict": "declined",
          "why": "A lost race runs the transform again, which breaks its at-most-once rule, and the JDK has no persistent sorted map.",
          "source": "../architecture.md §7.7",
          "link": "../architecture.md#77-inmemorystorage"
        },
        {
          "id": "coroutine-mutex",
          "name": "A coroutine `Mutex`",
          "verdict": "declined",
          "why": "Nothing stops a suspension inside it.",
          "source": "../architecture.md §7.7",
          "link": "../architecture.md#77-inmemorystorage"
        },
        {
          "id": "single-lane-dispatcher",
          "name": "A dispatcher with one lane",
          "verdict": "declined",
          "why": "It costs a thread hop per call for no gain.",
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
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One JVM lock guards every map, and the locked block cannot suspend.",
            "ref": "plan.md#58-the-in-memory-store",
            "excerpt": {
              "ref": "plan.md#58-the-in-memory-store",
              "heading": "5.8 The in-memory store",
              "paragraph": "`InMemoryStorage` implements the four stores. It has a public constructor with no argument and nothing public beyond the four stores. It has no clock: every time is passed in.",
              "hash": "b0eb9dad1290"
            }
          },
          {
            "text": "A page's cost does not grow with the entries that come after it.",
            "ref": "plan.md#58-the-in-memory-store",
            "excerpt": {
              "ref": "plan.md#58-the-in-memory-store",
              "heading": "5.8 The in-memory store",
              "paragraph": "`InMemoryStorage` implements the four stores. It has a public constructor with no argument and nothing public beyond the four stores. It has no clock: every time is passed in.",
              "hash": "b0eb9dad1290"
            }
          }
        ],
        "defense": "One lock makes each call one step for every other, `update` included, and the compiler refuses a suspension inside it. The data is kept in sorted maps grouped as it is listed, so a page starts at its position and reads no further than its last entry. Every value is built before a map changes, so a refused text writes nothing.",
        "steps": [
          {
            "id": "s3.memory",
            "what": "Add `InMemoryStorage` over the four stores: the cancellation check before the lock, the sorted groups, and the position of a scan.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#67-inmemorystoragekt"
          },
          {
            "id": "s3.runs",
            "what": "Run the suite over it.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          },
          {
            "id": "s4.smoke",
            "what": "Use each store once from end to end.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#85-gating-set"
          },
          {
            "id": "s4.load",
            "what": "Call it from eight threads, and compare a page's cost in a small and a large store.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          }
        ],
        "tests": [
          "component — the four contract classes, through `InMemoryAccountLinkStoreTest`, `InMemoryGuildSettingStoreTest`, `InMemoryJobStateStoreTest` and `InMemoryPluginKvStoreTest` (new)",
          "gating — `InMemoryStorageGatingTest` (new): each store used once",
          "nonfunctional — `InMemoryStorageNonFunctionalTest` (new): calls from eight threads lose nothing and tear no page, and a page costs the same however many entries come after it"
        ],
        "risks": [
          "Every call waits for one lock: the store is for tests and a small bot",
          "The cost case compares times, so a machine under heavy load could fail it with no defect",
          "A user, guild or plugin whose entries are all gone keeps an empty map"
        ],
        "source": "plan.md §5.8, §6.7, §8.3, §8.5, §8.6, §9",
        "link": "plan.md#58-the-in-memory-store"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt"
        ],
        "statements": [
          {
            "text": "`InMemoryStorage` was built with one JVM lock that guards every map, and the block it runs is no suspend function, so the compiler refuses a suspension inside it. Calls from eight threads lost nothing and tore no page.",
            "state": "as-planned"
          },
          {
            "text": "A scan was built to start at its position in a sorted map and to stop at the page's limit or the guild's end. A test compared a page before 1,000 and before 100,000 later entries and allows at most ten times the time, a margin for noise.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`InMemoryStorageGatingTest` was given five cases beyond the plan's four: the lists of account links, those of a guild's settings and entries, the refusal of a text and of a page limit outside their rules, a dataset's name made and read, and the wait a `Busy` failure reports.",
            "why": "With the plan's cases alone, a break in these reads, in the two refusals, in `DataSetName` or in a failure kind other than `NotFound` would pass the gating set.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "`InMemoryStorageGatingTest` was given six more cases, eleven beyond the plan's four and 15 in all: the other failure kinds, three refusals, a job's whole state, every kind of owner on the largest page, the order of dataset names, and the stored values' equality and printed form.",
            "why": "With the cases the gating set had before, a break in this part would pass it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          },
          {
            "what": "`InMemoryStorageGatingTest` was given six more cases, 17 beyond the plan's four and 21 in all: the scans from a position, a plugin's and a guild's, a job's whole state after a failure and a success, the dataset a miss names, and what makes two stored values or two owners unequal.",
            "why": "With them, every operation of the four stores has a gating case that asserts what it returns or stores, and every failure kind has one. The set does not cover every refusal, nor the exact printed form of the value types: both are recorded as known gaps, and the component set checks them.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
          }
        ]
      }
    },
    {
      "id": "implementation-gate",
      "group": "Tests",
      "name": "The gate on implementing a port, read from class bytes",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage` and its component tests",
      "gap": {
        "kind": "risk",
        "summary": "The gate on implementing a port can disappear without any check failing. The marker has landed, but no type uses it yet, and neither the ABI dump nor the compiler notices when the annotation is taken off a port.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt` — the marker, so far with no gated type",
          "`../research/implementation-opt-in-and-binary-surface.md:247` — removing the gate from a port passes the dump's check",
          "`../architecture.md:1163` — the risk, and the test that answers it"
        ],
        "source": "../research/implementation-opt-in-and-binary-surface.md §5",
        "link": "../research/implementation-opt-in-and-binary-surface.md#5-pitfalls-and-regrets"
      },
      "options": [
        {
          "id": "gate-and-class-bytes-test",
          "name": "Every port gated by `ExperimentalForInheritanceBotToolsApi`, and a component test that reads the annotation from each port's class file",
          "verdict": "accepted",
          "why": "The library can add a method to a port in a feature release, and a gate taken off fails a test. Reflection cannot see the annotation; the class file holds it.",
          "source": "../research/implementation-opt-in-and-binary-surface.md §6",
          "link": "../research/implementation-opt-in-and-binary-surface.md#6-recommendation-for-this-repo"
        },
        {
          "id": "experimental-marker",
          "name": "`ExperimentalBotToolsApi` as the gate",
          "verdict": "declined",
          "why": "A module that accepts changing API everywhere would accept implementing a port without noticing.",
          "source": "../research/implementation-opt-in-and-binary-surface.md §6",
          "link": "../research/implementation-opt-in-and-binary-surface.md#6-recommendation-for-this-repo"
        },
        {
          "id": "supported-extension-now",
          "name": "Implementing a port as a Supported Extension from the start",
          "verdict": "declined",
          "why": "That tier promises no new abstract member in a feature release. The ports move to it once the SQLite storage and an application have built against them.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-extension-and-stability"
        },
        {
          "id": "fun-interface",
          "name": "A port as a `fun interface`",
          "verdict": "declined",
          "why": "The gate cannot be put on one.",
          "source": "../research/implementation-opt-in-and-binary-surface.md §6",
          "link": "../research/implementation-opt-in-and-binary-surface.md#6-recommendation-for-this-repo"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Implementing a store needs `ExperimentalForInheritanceBotToolsApi`, and calling one needs nothing.",
            "ref": "plan.md#59-the-gate",
            "excerpt": {
              "ref": "plan.md#59-the-gate",
              "heading": "5.9 The gate",
              "paragraph": "Each store interface carries `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`. It is a plain interface, never a `fun interface`, which the annotation does not apply to.",
              "hash": "6f7180f3923f"
            }
          },
          {
            "text": "A test reads each store interface's class file and fails when the gate is gone.",
            "ref": "plan.md#59-the-gate",
            "excerpt": {
              "ref": "plan.md#59-the-gate",
              "heading": "5.9 The gate",
              "paragraph": "Each store interface carries `@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)`. It is a plain interface, never a `fun interface`, which the annotation does not apply to.",
              "hash": "6f7180f3923f"
            }
          }
        ],
        "defense": "The library will add methods to these stores in feature releases, which breaks whoever implements one, so implementing asks for an opt-in and calling does not. Nothing in the build notices when the annotation goes, so a test looks for it in each interface's class file. Five existing tests read class files through a private copy of one helper, and they now share it.",
        "steps": [
          {
            "id": "s3.ports",
            "what": "Put the gate on each of the four interfaces, and the opt-in on `InMemoryStorage`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/AccountLinkStore.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSettingStore.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/JobStateStore.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#59-the-gate"
          },
          {
            "id": "s4.helper",
            "what": "Move the reader of class files to the shared test support, and have the five tests use it.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/annotation/ClassFileText.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#68-the-five-tests-that-read-class-bytes"
          },
          {
            "id": "s4.gate",
            "what": "Add the test that looks for the gate in each interface's class file.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          }
        ],
        "tests": [
          "component — `StoragePortsGateTest` (new)",
          "component — `ExperimentalBotToolsApiTest`, `ExperimentalForInheritanceBotToolsApiTest`, `SupportedExtensionTest`, `TextCodecTest`, `TextParserTest` (amended): the shared helper, with no case changed"
        ],
        "risks": [
          "The test rests on how a release-candidate compiler writes the annotation: it runs again on the move to Kotlin 2.5.0",
          "No test compiles an implementation that lacks the opt-in"
        ],
        "source": "plan.md §5.9, §6.8, §8.3, §8.8, §9",
        "link": "plan.md#59-the-gate"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/AccountLinkStore.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSettingStore.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/JobStateStore.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/InMemoryStorage.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/annotation/ClassFileText.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt"
        ],
        "statements": [
          {
            "text": "Each of the four interfaces was built with `@SubclassOptInRequired` and `ExperimentalForInheritanceBotToolsApi`. Calling a store needs nothing, and neither does using `InMemoryStorage`, which opts in itself.",
            "state": "as-planned"
          },
          {
            "text": "`StoragePortsGateTest` was added and reads each interface's class file. It failed when the gate was taken off `JobStateStore` for a try, and passes with it back. The reader of class files moved to one helper, which five older tests use too.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "contract-suite",
      "group": "Tests",
      "name": "The contract suite, in core's test fixtures",
      "system": "storage",
      "where": "`bottools-core`: `src/testFixtures` · `bottools-core/build.gradle.kts`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing would hold two stores to one behaviour. The ports' promises on order, pages and `update` would live in documentation alone, and the later SQLite storage could drift from the in-memory one. The build is ready to keep test fixtures out of a publication, but no module has any.",
        "evidence": [
          "`bottools-core/build.gradle.kts:1` — the module's one plugin, with no test fixtures",
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:73` — the fixtures' variants, already kept out of every publication",
          "`../65-test-fixtures-packaging/consequences.md:138` — what the build gives this unit, the first to use fixtures",
          "`../architecture.md:700` — what the suite pins beyond the plain cases"
        ],
        "source": "../architecture.md §7.8",
        "link": "../architecture.md#78-the-port-contract-suite"
      },
      "options": [
        {
          "id": "abstract-class-per-port",
          "name": "One abstract class per port in core's unpublished test fixtures, run here against `InMemoryStorage` in the component set",
          "verdict": "accepted",
          "why": "The SQLite storage later extends the same classes, and the suite can read core's `internal` declarations.",
          "source": "../architecture.md §7.8",
          "link": "../architecture.md#78-the-port-contract-suite"
        },
        {
          "id": "separate-module",
          "name": "A separate unpublished module",
          "verdict": "declined",
          "why": "It loses access to `internal` declarations and carries explicit API mode, a dump and Dokka for a test suite.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "test-factory",
          "name": "`@TestFactory` or parameterized tests over the implementations",
          "verdict": "declined",
          "why": "They need every implementation on one classpath.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "published-fixtures",
          "name": "Publishing the test fixtures",
          "verdict": "declined",
          "why": "That is a later unit of the whole plan (#17).",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "interface-per-port",
          "name": "Test interfaces with default methods",
          "verdict": "declined",
          "why": "An interface holds no state for a test. They fit only a class that must run several ports' suites at once.",
          "source": "../research/contract-suite-packaging.md §6",
          "link": "../research/contract-suite-packaging.md#6-recommendation-for-this-repository"
        },
        {
          "id": "same-exception-instance",
          "name": "A suite that asks for the very exception a transform threw",
          "verdict": "declined",
          "why": "A store that changes threads can hand its caller a copy of the exception, of the same class and with the original as its cause. The suite compares the class.",
          "source": "plan.md §9",
          "link": "plan.md#9-risks-and-edge-cases"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The suite is one abstract class per store in core's unpublished test fixtures.",
            "ref": "plan.md#510-the-contract-suite",
            "excerpt": {
              "ref": "plan.md#510-the-contract-suite",
              "heading": "5.10 The contract suite",
              "paragraph": "`bottools-core` applies `java-test-fixtures`, and the suite is in `src/testFixtures`, package `com.spartanlabs.testing.support.bottools.storage`, which no test-set task selects.",
              "hash": "073be8539955"
            }
          },
          {
            "text": "It runs over `InMemoryStorage` and over a store that runs every call on another dispatcher.",
            "ref": "plan.md#510-the-contract-suite",
            "excerpt": {
              "ref": "plan.md#510-the-contract-suite",
              "heading": "5.10 The contract suite",
              "paragraph": "`bottools-core` applies `java-test-fixtures`, and the suite is in `src/testFixtures`, package `com.spartanlabs.testing.support.bottools.storage`, which no test-set task selects.",
              "hash": "073be8539955"
            }
          }
        ],
        "defense": "The suite states the contract once, as tests that any store can run. The second run, over a store that changes threads, shows that a real suspension alters no returned `Result` and that a store over a database can keep the contract. The fixtures stay out of every publication through the build's existing skip and check, so no build convention changes.",
        "steps": [
          {
            "id": "s3.build",
            "what": "Apply `java-test-fixtures` to `bottools-core` and declare JUnit, `kotlin-test` and the coroutines' test library for the fixtures.",
            "files": [
              "bottools-core/build.gradle.kts"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-the-build"
          },
          {
            "id": "s3.suite",
            "what": "Add the four contract classes, 59 cases in all, and their shared support.",
            "files": [
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/ContractSupport.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/AccountLinkStoreContract.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/GuildSettingStoreContract.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/JobStateStoreContract.kt",
              "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt"
            ],
            "check": "`./gradlew :bottools-core:detektTestFixtures`",
            "link": "plan.md#82-the-contract-suite"
          },
          {
            "id": "s3.runs",
            "what": "Add `SuspendingStorage`, which runs each call on another dispatcher, and the eight classes that run the suite.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingAccountLinkStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingGuildSettingStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingJobStateStoreTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingPluginKvStoreTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          },
          {
            "id": "s6.publication",
            "what": "Read the generated POM and module metadata: neither names the fixtures or a test library.",
            "files": [
              "bottools-core/build.gradle.kts"
            ],
            "check": "`./gradlew :bottools-core:generatePomFileForMavenPublication :bottools-core:generateMetadataFileForMavenPublication`",
            "link": "plan.md#88-what-to-run-r-1025"
          }
        ],
        "tests": [
          "component — `AccountLinkStoreContract`, `GuildSettingStoreContract`, `JobStateStoreContract` and `PluginKvStoreContract` (new, in the test fixtures), each run by an `InMemory…` and a `Suspending…` class (new)"
        ],
        "risks": [
          "The suite writes only through a store, so it cannot show how one reads a broken row: the SQLite storage (#6) tests that itself",
          "`bottools-core` is the first module with test fixtures, so the detekt exemptions made for them meet a real suite here first"
        ],
        "source": "plan.md §5.10, §6.1, §8.1 to §8.3, §8.8",
        "link": "plan.md#510-the-contract-suite"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "bottools-core/build.gradle.kts",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/AccountLinkStoreContract.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/GuildSettingStoreContract.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/JobStateStoreContract.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/PluginKvStoreContract.kt",
          "bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/ContractSupport.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/storage/SuspendingStorage.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingAccountLinkStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingGuildSettingStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingJobStateStoreTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingPluginKvStoreTest.kt"
        ],
        "statements": [
          {
            "text": "The suite was built as four abstract classes, one per store and 65 cases in all, six more than planned, in the test fixtures of `bottools-core`. The generated POM and module metadata name neither the fixtures nor a test library.",
            "state": "amended",
            "ref": "final-implementation.md#three-contracts-have-more-cases",
            "excerpt": {
              "ref": "final-implementation.md#three-contracts-have-more-cases",
              "heading": "Three contracts have more cases",
              "paragraph": "Departs from: plan §8.2, 59 cases. · As built: 65 cases, which run twice. Three of the new ones remove something from a store that holds nothing, and expect `Result.success(false)`: · `AccountLinkStoreContract`: `unlink for a user who never linked an account removes nothing`; · `GuildSettingStoreContract`: `clear for a guild that never had a setting removes nothing`; · `PluginKvStoreContract`: `remove for a plugin that never had an entry removes nothing`.",
              "hash": "5f533876a94c"
            }
          },
          {
            "text": "It ran over `InMemoryStorage` and over `SuspendingStorage`, which runs every call on another dispatcher, and passed over both: 130 cases.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The suite was given three cases beyond the plan's 59, which run twice: `AccountLinkStoreContract`, `GuildSettingStoreContract` and `PluginKvStoreContract` got one more each, a removal from a store that holds nothing, which succeeds with `false`.",
            "why": "The plan's cases remove from a guild, a user or a plugin that was written before, and `InMemoryStorage` has another path for one that never was.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#three-contracts-have-more-cases"
          },
          {
            "what": "`PluginKvStoreContract` was given three more cases, for a guild's scan, so the suite has 65 cases, six beyond the plan's 59.",
            "why": "A store can read a guild's page by another query than a plugin's, so a break in one of them does not show in the other.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#three-contracts-have-more-cases"
          }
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
        "summary": "Neither document describes a store. The README's list of what `bottools-core` holds today stops at the logging events, and the changelog says that no module uses test fixtures yet, which this change makes untrue.",
        "evidence": [
          "`README.md:21` — what `bottools-core` holds today",
          "`CHANGELOG.md:50` — no module applies the test fixtures plugin yet"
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
            "text": "`README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` describe the stores with this change.",
            "ref": "plan.md#69-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#69-readme-changelog-and-contributing",
              "heading": "6.9 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "`README.md`, the paragraph that lists what `bottools-core` holds (lines 19-25). Its end changes from \"…; and the named logging events: `EventName`, `EventCatalogue`, `EventLog` and `EventFields`.\" to the following, so the \"and\" before \"the named logging events\" goes:",
              "hash": "ebab6934aa1b"
            }
          }
        ],
        "defense": "The README and CONTRIBUTING list what `bottools-core` holds, so both gain the stores. The changelog gains one bullet, and its sentence that no module applies the test fixtures plugin goes. The phase design carries a dated note on the points this unit settles, which lands with the change.",
        "steps": [
          {
            "id": "s5.a",
            "what": "Add the keyed stores to the README's list of what `bottools-core` holds.",
            "files": [
              "README.md"
            ],
            "link": "plan.md#69-readme-changelog-and-contributing"
          },
          {
            "id": "s5.b",
            "what": "Add one bullet under Added in the changelog's `[Unreleased]`, and say that `bottools-core` applies the test fixtures plugin.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#69-readme-changelog-and-contributing"
          },
          {
            "id": "s5.c",
            "what": "Add the stores to the `bottools-core` row of CONTRIBUTING's module table.",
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
            "text": "`README.md` gained the keyed stores in its list of what `bottools-core` holds, `CHANGELOG.md` one bullet under Added and the note that the module applies the test fixtures plugin, and `CONTRIBUTING.md` the stores in its module table.",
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
        "summary": "The dump of the module's public API holds no store. The ports are Stable Core to call and stay in the dump, so the build's check fails until it is regenerated.",
        "evidence": [
          "`bottools-core/api/bottools-core.api` — the dump, with no declaration of a `storage` package",
          "`../architecture.md:958` — gated ports stay in the dump",
          "`../architecture.md:1132` — changes that touch the dump land one after the other"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-regenerated",
          "name": "The dump regenerated with this change, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "why": "The new declarations are recorded where a review sees them. No module's version changes before the release.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "ports-out-of-the-dump",
          "name": "The gated ports left out of the dump",
          "verdict": "declined",
          "why": "Calling a port is Stable Core, so its shape has to be checked.",
          "source": "../research/implementation-opt-in-and-binary-surface.md §6",
          "link": "../research/implementation-opt-in-and-binary-surface.md#6-recommendation-for-this-repo"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The dump grows from 261 to 499 lines, and no line leaves it.",
            "ref": "plan.md#611-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#611-the-abi-dump-and-the-version",
              "heading": "6.11 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 261 to 499 lines: 238 lines are added in one block after line 227, before `com/spartanlabs/bottools/text/TextCodec`, and none is removed or changed. After s1 it is 326 lines, after s2 432 and after s3 499.",
              "hash": "4bd283e5c296"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#611-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#611-the-abi-dump-and-the-version",
              "heading": "6.11 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 261 to 499 lines: 238 lines are added in one block after line 227, before `com/spartanlabs/bottools/text/TextCodec`, and none is removed or changed. After s1 it is 326 lines, after s2 432 and after s3 499.",
              "hash": "4bd283e5c296"
            }
          }
        ],
        "defense": "The stores are Stable Core to call, so the dump records them, and each stage that adds a public declaration regenerates it and reviews the lines it gained. The gate does not show there, which is why it has a test of its own. Nothing is released yet, so the version stays.",
        "steps": [
          {
            "id": "s1.cases",
            "what": "Regenerate the dump after each of the first three stages and review it: it only gains lines.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiCheck`",
            "link": "plan.md#611-the-abi-dump-and-the-version"
          },
          {
            "id": "s6.core",
            "what": "Run the module's whole check with the final dump.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#88-what-to-run-r-1025"
          },
          {
            "id": "s6.reference",
            "what": "Check that the new package reaches the umbrella's jars and the aggregated API reference.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate`",
            "link": "plan.md#88-what-to-run-r-1025"
          }
        ],
        "tests": [],
        "risks": [
          "The later units #70, #71 and #72 regenerate the same dump, so they land one after the other",
          "The names of the package, the stores and their operations are fixed for good with the first release"
        ],
        "source": "plan.md §6.11, §5.11, §8.8, §11",
        "link": "plan.md#611-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/api/bottools-core.api"
        ],
        "statements": [
          {
            "text": "The dump grew from 261 to 499 lines, and no line left it. The module's whole check passed with it, and the new package reached the umbrella's sources jar and the aggregated API reference.",
            "state": "as-planned"
          },
          {
            "text": "The version stayed `1.0.0-SNAPSHOT`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "subscriptions-and-erasure",
      "group": "Left for later",
      "name": "Subscriptions, erasure and the `Flow` page helpers",
      "system": "storage",
      "where": "`bottools-core`: `com.spartanlabs.bottools.storage`",
      "gap": {
        "kind": "missing",
        "summary": "Two of the six ports stay unwritten: the subscriptions a tracker or a feed polls, and the erasure of a person's or a guild's data. The first acceptance criterion of #4 is met only with them.",
        "evidence": [
          "`../architecture.md:1127` — the later unit's scope",
          "`../architecture.md:623` — erasure and its report"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "left-to-71",
          "name": "Left to #71, over the stores of this change",
          "verdict": "accepted",
          "why": "It builds on the paging contract, `DataSetName`, `InMemoryStorage` and the suite, so these land first.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Subscriptions, erasure and the `Flow` page helpers come with #71, which extends `InMemoryStorage` and the suite in place.",
            "ref": "plan.md#no-subscriptions-no-erasure-and-no-page-helpers",
            "excerpt": {
              "ref": "plan.md#no-subscriptions-no-erasure-and-no-page-helpers",
              "heading": "No subscriptions, no erasure and no page helpers",
              "paragraph": "`SubscriptionStore`, `UserDataEraser`, `ErasureReport`, `DataSetName`'s constant for subscriptions and the `Flow` page helpers belong to #71, which extends `InMemoryStorage` and the suite in place.",
              "hash": "26910dcb2a0a"
            }
          }
        ],
        "defense": "Subscriptions and erasure build on what this unit lands: the paging contract, the dataset names, the in-memory store under one lock, and the suite. #71 adds its two interfaces to the same class and the same tests. Its removals and its times follow the rules set here.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until #71 lands, nothing erases a person's or a guild's data across the stores"
        ],
        "source": "plan.md §4, §11",
        "link": "plan.md#no-subscriptions-no-erasure-and-no-page-helpers"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No subscription store, no erasure and no `Flow` page helper was added: they stay with #71, which finds the paging contract, `DataSetName`, `InMemoryStorage` and the contract suite in place to extend.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4, §12 and the build), each open, with its owner:",
              "hash": "8699af5c5297"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.storage`: four stores, the failures they return, their value types and `InMemoryStorage`. It is Stable Core to call, and implementing a store is Experimental. No dependency is added, and the ABI dump gains 238 lines and loses none. The module is the first with test fixtures, which stay unpublished. Nothing is published and the version stays at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the stores reach consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "storage",
        "effect": "additive",
        "summary": "Its public API gains the package `storage`, and its ABI dump 238 lines, without the gate on the four stores, which a dump does not show. It gains no dependency, and no published file names its test fixtures or a test library.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "system": "storage",
        "effect": "additive",
        "summary": "The umbrella's sources and javadoc jars gain the `storage` package, and the aggregated reference on the project site gains its page at the next deployment. The API pages print the sequence diagram of `PluginKvStore` as its source text, since nothing in the documentation build draws it.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The module's check and the CI workflows",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`:bottools-core:check` compiles the test fixtures, runs detekt over them and has fixtures to keep out of a publication for the first time. It runs the suite twice, a case on eight threads and a timing comparison, which a machine under heavy load could fail. No build convention and no workflow changes.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The typed settings (#70)",
        "kind": "system",
        "system": "storage",
        "effect": "additive",
        "summary": "They are built on `GuildSettingStore`, which takes and returns text.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Subscriptions and erasure (#71)",
        "kind": "system",
        "system": "storage",
        "effect": "additive",
        "summary": "They extend `InMemoryStorage`, the test store that changes threads, the suite and the gate test in place.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The SQLite storage (#6)",
        "kind": "system",
        "system": "storage",
        "effect": "additive",
        "summary": "It is the second implementation of the four stores, and gets the suite to run in its integration set.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The command model (#5) and the bot runtime (#7)",
        "kind": "system",
        "system": "storage",
        "effect": "additive",
        "summary": "The command model takes settings and plugin entries, with `InMemoryStorage` for its tests; the runtime records its jobs through `JobStateStore`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Its import of the earlier data (MagicBot#4) writes through `link` and `set`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Code that implements a store or delegates to one",
        "need": "required",
        "system": "storage",
        "summary": "Opt in on the class with `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`. Calling a store and using `InMemoryStorage` need nothing.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Code that stores a text from outside",
        "need": "required",
        "system": "storage",
        "summary": "Keep a key's text and an account to 1 to 256 characters, and every stored text free of U+0000 and unpaired surrogates: a text outside the rule makes the call throw.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The SQLite storage (#6)",
        "need": "required",
        "system": "storage",
        "summary": "Run the four classes of the suite, 65 cases, and test what they cannot: a stored name built through `parse`, a broken stored row reported as `Corrupt`, a stored `0` read as an id the entry's owner lacks, and the failure kinds only a durable store raises.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The typed settings (#70)",
        "need": "required",
        "system": "storage",
        "summary": "Settle how a typed write reports a text that `TextCodecs.text` accepts and a store refuses.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Subscriptions and erasure (#71)",
        "need": "required",
        "system": "storage",
        "summary": "Keep the rules that hold for every store, and give a subscription's target a length limit of its own.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "need": "required",
        "system": "storage",
        "summary": "Compute the next due time after a failure and pass it to `recordFailure`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot's import (MagicBot#4)",
        "need": "required",
        "system": null,
        "summary": "Settle what it does with an account or a text that the stores refuse.",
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
        "surface": "`StorageException`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "The abstract base of every failure a store returns. Its constructor is internal, so only this library adds a kind directly under it. No message and no property holds a stored text.",
        "link": "plan.md#53-the-failure-kinds"
      },
      {
        "surface": "`NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "storage",
        "summary": "The six kinds, nested in `StorageException` and open, so a store refines one of them and a caller branches on the six with an `else`. `Busy` is the one transient kind; how long a call waits before it is the store's own bound, and a store without a bound, such as `InMemoryStorage`, never returns it.",
        "link": "plan.md#53-the-failure-kinds"
      },
      {
        "surface": "`DataSetName`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "A final value class in the names' grammar, at most 67 characters: `core.account_links`, `core.guild_settings`, `core.job_states`, and `kv.` before a plugin's id. Its constructor serves literals, and `parse` returns a `Result`.",
        "link": "plan.md#54-names-keys-and-values"
      },
      {
        "surface": "`AccountLinkStore`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "storage",
        "summary": "A person's game accounts, one per game: `link`, `unlink`, `read`, `linksOf` and `linksFor`. Implementing it needs `ExperimentalForInheritanceBotToolsApi`.",
        "link": "plan.md#66-pagingkt-and-the-four-stores"
      },
      {
        "surface": "`GuildSettingStore`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "storage",
        "summary": "A guild's settings as text: `read`, `set`, `clear` and `settingsOf`. Implementing it needs `ExperimentalForInheritanceBotToolsApi`.",
        "link": "plan.md#66-pagingkt-and-the-four-stores"
      },
      {
        "surface": "`JobStateStore`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "storage",
        "summary": "Where a background job stands: `read`, `recordStart`, `recordSuccess`, `recordFailure`, which returns the updated state, and `clear`. Implementing it needs `ExperimentalForInheritanceBotToolsApi`.",
        "link": "plan.md#55-job-states"
      },
      {
        "surface": "`PluginKvStore`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "storage",
        "summary": "A plugin's own entries: `read`, `put`, `remove`, `update`, which changes one entry in one step, and two paged scans. Implementing it needs `ExperimentalForInheritanceBotToolsApi`.",
        "link": "plan.md#57-update"
      },
      {
        "surface": "`MAX_PAGE_LIMIT`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "The most entries one page can hold, 1000.",
        "link": "plan.md#56-order-and-pages"
      },
      {
        "surface": "`AccountLink`, `GuildSetting`, `JobState`, `KvKey` and `KvEntry`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "Final immutable classes that check their own text when they are made. `toString` leaves out the account, the value, the cursor and the key's text. An account identifies a person and a plugin's value can be a secret, and neither the types nor a store's contract encrypts them.",
        "link": "plan.md#54-names-keys-and-values"
      },
      {
        "surface": "`KvOwner` and `RecordedTime`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "Sealed: an entry belongs to the plugin as a whole, a guild, a user or a member of a guild, and a time is `NotYet` or `At`, in whole milliseconds.",
        "link": "plan.md#54-names-keys-and-values"
      },
      {
        "surface": "`InMemoryStorage`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "A final class that implements the four stores, for tests and for a bot that needs no durability. It is safe to call from any thread, and `NotFound` is the only failure it returns.",
        "link": "plan.md#58-the-in-memory-store"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "8aa0568",
        "merge": "beedfda",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 261,
            "classes": 27,
            "members": 180
          },
          "after": {
            "lines": 499,
            "classes": 56,
            "members": 331
          },
          "classes": {
            "added": [
              "AccountLink",
              "AccountLinkStore",
              "DataSetName",
              "DataSetName$Companion",
              "GuildSetting",
              "GuildSettingStore",
              "InMemoryStorage",
              "JobState",
              "JobStateStore",
              "KvEntry",
              "KvKey",
              "KvOwner",
              "KvOwner$Global",
              "KvOwner$Guild",
              "KvOwner$Member",
              "KvOwner$User",
              "PagingKt",
              "PluginKvStore",
              "PluginKvStore$DefaultImpls",
              "RecordedTime",
              "RecordedTime$At",
              "RecordedTime$NotYet",
              "StorageException",
              "StorageException$Busy",
              "StorageException$Conflict",
              "StorageException$Corrupt",
              "StorageException$NotFound",
              "StorageException$SchemaTooNew",
              "StorageException$Unexpected"
            ],
            "removed": []
          },
          "members": {
            "added": 151,
            "removed": []
          },
          "addedKinds": {
            "final": 8,
            "interface": 6,
            "nested": 14,
            "abstract": 1
          },
          "seams": [
            {
              "name": "AccountLinkStore",
              "kind": "interface",
              "members": 5,
              "implementations": [
                {
                  "name": "InMemoryStorage",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "GuildSettingStore",
              "kind": "interface",
              "members": 4,
              "implementations": [
                {
                  "name": "InMemoryStorage",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "JobStateStore",
              "kind": "interface",
              "members": 5,
              "implementations": [
                {
                  "name": "InMemoryStorage",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "KvOwner",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "KvOwner.Global",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "KvOwner.Guild",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "KvOwner.Member",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "KvOwner.User",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [
                "KvKey(…)"
              ],
              "returnedBy": [
                "KvKey.getOwner"
              ]
            },
            {
              "name": "PluginKvStore",
              "kind": "interface",
              "members": 8,
              "implementations": [
                {
                  "name": "InMemoryStorage",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "RecordedTime",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "RecordedTime.At",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "RecordedTime.NotYet",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [
                "JobState(…)"
              ],
              "returnedBy": [
                "JobState.getLastStartedAt",
                "JobState.getLastSucceededAt",
                "JobState.getNextDueAt"
              ]
            },
            {
              "name": "StorageException",
              "kind": "abstract",
              "members": 0,
              "implementations": [
                {
                  "name": "StorageException.Busy",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "StorageException.Conflict",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "StorageException.Corrupt",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "StorageException.NotFound",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "StorageException.SchemaTooNew",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "StorageException.Unexpected",
                  "nested": true,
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
    },
    "changes": [
      {
        "what": "The contract suite an implementation must pass has 65 cases, not 59: three remove something from a store that holds nothing, and three hold a guild's scan to what a plugin's scan is held to.",
        "why": "`InMemoryStorage` has another path for a user, guild or plugin that was never written, and a store can read a guild's page by another query than a plugin's.",
        "when": "#69 landing",
        "entry": "adaptation.2",
        "system": "storage",
        "ref": "final-implementation.md#three-contracts-have-more-cases"
      },
      {
        "what": "The SQLite storage's own tests also cover a stored name built through `parse` and a stored `0` read as an id the entry's owner lacks.",
        "why": "The suite writes only through the stores, so it cannot make a stored row that a name, an id or a value type refuses.",
        "when": "#69 landing",
        "entry": "adaptation.2",
        "system": "storage",
        "ref": "consequences.md#6-follow-ups"
      },
      {
        "what": "The API reference says that an account identifies a person, that a plugin's value can be a secret, and that neither the types nor a store's contract encrypts them.",
        "why": "A consumer reads the API reference without the plan, so what stored data can reveal stands there.",
        "when": "#69 landing",
        "entry": "api.8",
        "system": "storage",
        "ref": "final-implementation.md#the-comments-say-more-than-the-plans-text-and-two-stand-above-the-kdoc"
      },
      {
        "what": "The API reference says that the time a call waits before `Busy` is the store's own bound, and that a store without one never returns this kind.",
        "why": "No store interface states a bound, so a caller reads there which stores can be busy.",
        "when": "#69 landing",
        "entry": "api.1",
        "system": "storage",
        "ref": "final-implementation.md#the-comments-say-more-than-the-plans-text-and-two-stand-above-the-kdoc"
      },
      {
        "what": "The API pages print the sequence diagram of `PluginKvStore` as its source text, in a code block.",
        "why": "The diagram was added beyond the plan, and nothing in the documentation build draws it. The list above it states the same rules in words.",
        "when": "#69 landing",
        "entry": "downstream.1",
        "system": "storage",
        "ref": "consequences.md#5-known-gaps"
      }
    ]
  },
  "tests": {
    "base": "55020365bdad2e8a5e9ea4c438e9bd0a17ab7f98",
    "updated": "2026-12-24T02:58:55Z",
    "added": [
      {
        "class": "StorageExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StorageExceptionTest.kt",
        "tests": 4,
        "rows": [
          "storage-exception"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "DataSetNameTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/DataSetNameTest.kt",
        "tests": 3,
        "rows": [
          "data-set-name"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "StorageNamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
        "tests": 5,
        "rows": [
          "data-set-name",
          "storage-exception"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "StoredValuesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
        "tests": 7,
        "rows": [
          "account-link-store",
          "guild-setting-store",
          "job-state-store",
          "plugin-kv-store"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "StoredTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
        "tests": 2,
        "rows": [
          "plugin-kv-store"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "InMemoryAccountLinkStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
        "tests": 15,
        "rows": [
          "account-link-store",
          "in-memory-storage",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "InMemoryGuildSettingStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
        "tests": 11,
        "rows": [
          "guild-setting-store",
          "in-memory-storage",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "InMemoryJobStateStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
        "tests": 14,
        "rows": [
          "job-state-store",
          "in-memory-storage",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "InMemoryPluginKvStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt",
        "tests": 25,
        "rows": [
          "plugin-kv-store",
          "paging-contract",
          "in-memory-storage",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 25,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-24T02:58:55Z"
        }
      },
      {
        "class": "SuspendingAccountLinkStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingAccountLinkStoreTest.kt",
        "tests": 15,
        "rows": [
          "account-link-store",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "SuspendingGuildSettingStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingGuildSettingStoreTest.kt",
        "tests": 11,
        "rows": [
          "guild-setting-store",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "SuspendingJobStateStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingJobStateStoreTest.kt",
        "tests": 14,
        "rows": [
          "job-state-store",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "SuspendingPluginKvStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingPluginKvStoreTest.kt",
        "tests": 25,
        "rows": [
          "plugin-kv-store",
          "paging-contract",
          "contract-suite"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 25,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-24T02:58:55Z"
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
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "InMemoryStorageGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
        "tests": 21,
        "rows": [
          "in-memory-storage",
          "account-link-store",
          "guild-setting-store",
          "plugin-kv-store",
          "job-state-store",
          "paging-contract",
          "data-set-name",
          "storage-exception"
        ],
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 21,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-24T02:58:55Z"
        }
      },
      {
        "class": "InMemoryStorageNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
        "tests": 2,
        "rows": [
          "in-memory-storage",
          "paging-contract"
        ],
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "StoredValuesNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
        "tests": 2,
        "rows": [
          "storage-exception",
          "plugin-kv-store"
        ],
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "PageLimitDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/PageLimitDeterministicTest.kt",
        "tests": 1,
        "rows": [
          "paging-contract"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "RecordedTimeDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/RecordedTimeDeterministicTest.kt",
        "tests": 2,
        "rows": [
          "job-state-store"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      }
    ],
    "amended": [
      {
        "class": "ExperimentalBotToolsApiTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt",
        "rows": [
          "implementation-gate"
        ],
        "stage": "s4",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "ExperimentalForInheritanceBotToolsApiTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
        "rows": [
          "implementation-gate"
        ],
        "stage": "s4",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "SupportedExtensionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt",
        "rows": [
          "implementation-gate"
        ],
        "stage": "s4",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
        "rows": [
          "implementation-gate"
        ],
        "stage": "s4",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextParserTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
        "rows": [
          "implementation-gate"
        ],
        "stage": "s4",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "TextCodecsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "EventLogGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/EventLogGatingTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "ResultsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "BotToolsExceptionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "NamesGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "ExperimentalForInheritanceBotToolsApiGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "ValueFormatExceptionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "IdsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/IdsGatingTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "EventLogTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventLogTest.kt",
        "tests": 15,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "FoldFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
        "tests": 8,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "SuspendCatchingTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
        "tests": 13,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "NameParseTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
        "tests": 7,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "BotToolsExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
        "tests": 9,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "IdsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/IdsTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "NameComparisonTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
        "tests": 5,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsFailureTest.kt",
        "tests": 2,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "EventFieldsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventFieldsTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "NameConstructorTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
        "tests": 5,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsListTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
        "tests": 10,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "ValueFormatExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
        "tests": 11,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsEnumerationTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsEnumerationTest.kt",
        "tests": 11,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "LoggingSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "RecoverFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
        "tests": 9,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsBooleanTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsBooleanTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsDurationTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsDurationTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsIdsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsIdsTest.kt",
        "tests": 8,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "EventCatalogueTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventCatalogueTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "FlatMapTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "NameConstantTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstantTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsRoundTripTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsRoundTripTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsSurfaceTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsTextTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsTextTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsWholeNumberTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsWholeNumberTest.kt",
        "tests": 5,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "EventLogOutputIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/text/TextCodecsJdaIntegrationTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "JdaKtxLinkageTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/JdaKtxLinkageTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "IdsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/id/IdsJdaIntegrationTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "LogTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/LogTextDeterministicTest.kt",
        "tests": 5,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "NameSyntaxDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt",
        "tests": 12,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "EventFieldKeysDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt",
        "tests": 3,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "ResultsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt",
        "tests": 3,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "CodecSupportDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/CodecSupportDeterministicTest.kt",
        "tests": 5,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsListDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "ValueFormatExceptionDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "IdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/IdsDeterministicTest.kt",
        "tests": 3,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "NamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
        "tests": 3,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsEnumerationDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsEnumerationDeterministicTest.kt",
        "tests": 3,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsIdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsIdsDeterministicTest.kt",
        "tests": 6,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsTextDeterministicTest.kt",
        "tests": 3,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsWholeNumberDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsWholeNumberDeterministicTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsBooleanDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsBooleanDeterministicTest.kt",
        "tests": 3,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsDurationDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsDurationDeterministicTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsPhrasesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsPhrasesDeterministicTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "EventLogNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "TextCodecsNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "NamesNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
        "tests": 4,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      },
      {
        "class": "BotToolsExceptionNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt",
        "tests": 1,
        "rows": [],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T02:53:07Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "bottools-data-sqlite": {
          "integration": {
            "classes": 2
          }
        },
        "bottools-stats": {
          "integration": {
            "classes": 1
          }
        },
        "build-logic": {
          "gating": {
            "classes": 3
          },
          "component": {
            "classes": 16
          },
          "integration": {
            "classes": 17
          },
          "deterministic": {
            "classes": 5
          },
          "e2e": {
            "classes": 4
          },
          "nonfunctional": {
            "classes": 2
          }
        }
      }
    }
  },
  "roadmap": {
    "issue": 4,
    "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
    "asOf": "2026-12-23",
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
      "issue": 70,
      "note": "typed access to settings, over `GuildSettingStore`; it settles how a typed write reports a text the store refuses"
    },
    {
      "issue": 71,
      "note": "the subscriptions, the erasure, the `Flow` page helpers and the completed suite"
    },
    {
      "issue": 6,
      "note": "the durable store runs the suite, and tests broken stored rows and the failure kinds only it can raise"
    },
    {
      "name": "The graduation of the four stores from the implementation gate",
      "note": "to `@SupportedExtension`, once the SQLite storage and an application have built against them"
    },
    {
      "name": "A warning for an ignored `Result`",
      "note": "whether the library marks its operations with `@MustUseReturnValues` is a choice for the whole library; no issue holds it yet"
    },
    {
      "name": "The move to Kotlin 2.5.0",
      "note": "runs the gate test again, since it searches for what the compiler writes; due before the first release"
    },
    {
      "name": "Drawing Mermaid diagrams on the API pages",
      "note": "a change to the documentation build, so that the diagram of `PluginKvStore` shows as one; no issue holds it yet"
    },
    {
      "name": "One place for the reason of a `@Suppress`",
      "note": "above the KDoc in two files and under it in four; a move of comments alone, for the next change to one of those files"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The as-built change of `InMemoryStorageGatingTest` that answers Quality Review 2 gave as its reason that every public type and function of the storage package then had a gating case. Quality Review 3 found that this claims too much. The reason now says only what those cases catch, and the next change says what the gating set covers and what it does not.",
        "when": "2026-12-24",
        "ref": "final-implementation.md#the-gating-set-has-seventeen-more-cases"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "64": "../64-failure-foundations/dashboard.html",
    "65": "../65-test-fixtures-packaging/dashboard.html",
    "66": "../66-ids-and-names/dashboard.html",
    "67": "../67-text-codecs/dashboard.html",
    "68": "../68-logging-events/dashboard.html",
    "71": "../71-storage-subscriptions-and-erasure/dashboard.html"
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
