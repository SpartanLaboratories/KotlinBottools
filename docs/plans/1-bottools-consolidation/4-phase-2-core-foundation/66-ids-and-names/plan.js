/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 66,
  "slug": "66-ids-and-names",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names",
  "kind": "issue",
  "title": "Ids and names",
  "issueTitle": "Phase 2 · 3 — Ids and validated names",
  "function": "No type in `bottools-core` names a Discord snowflake or a stored name. Its public surface is the stability markers, the failure base and the `Result` helpers, so the ports to come would key their data by a bare `Long` or an open string. This run adds the `com.spartanlabs.bottools.id` package: the five ids, `GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId`, as value classes over `Long`, printed unsigned; and the six stored names, `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey`, as value classes over text that one internal grammar checks, read from data only through `parse`, which fails with `ValueFormatException`. All of them are public at Stable Core, and the grammar gets its tests. Unit 3 of #4, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-22T15:20:20Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-66-ids-and-validated-names",
  "baseline": {
    "ref": "main",
    "sha": "d2ad6104362d5219aa2f84bb39476ecb723f4aa1",
    "date": "2026-12-22"
  },
  "asBuilt": {
    "sha": "3a97b4a2a8de988f454c49c4bd7a98a143038309",
    "merge": "3a97b4a2a8de988f454c49c4bd7a98a143038309",
    "pr": 77,
    "date": "2026-12-22",
    "at": "2026-12-22T18:13:30Z",
    "footprint": {
      "computed": {
        "base": "d2ad610",
        "merge": "3a97b4a",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 57,
        "add": 28757,
        "del": 5249,
        "byKind": {
          "code": {
            "files": 12,
            "add": 780,
            "del": 0
          },
          "tests": {
            "files": 14,
            "add": 1157,
            "del": 0
          },
          "dump": {
            "files": 1,
            "add": 202,
            "del": 0
          },
          "documents": {
            "files": 8,
            "add": 1445,
            "del": 3
          },
          "boards": {
            "files": 22,
            "add": 25173,
            "del": 5246
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 27,
          "add": 26607,
          "del": 5246,
          "kinds": {
            "documents": 1434,
            "boards": 30419
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 20,
              "add": 24007,
              "del": 5184,
              "kinds": {
                "documents": 1434,
                "boards": 27757
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 17,
                  "add": 23335,
                  "del": 5025,
                  "kinds": {
                    "documents": 1434,
                    "boards": 26926
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 14,
                      "add": 22943,
                      "del": 4988,
                      "kinds": {
                        "documents": 1434,
                        "boards": 26497
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 7,
              "add": 2600,
              "del": 62,
              "kinds": {
                "boards": 2662
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/ids-and-names/",
                  "files": 3,
                  "add": 2533,
                  "del": 0,
                  "kinds": {
                    "boards": 2533
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 27,
          "add": 2139,
          "del": 0,
          "kinds": {
            "code": 780,
            "tests": 1157,
            "dump": 202
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 26,
              "add": 1937,
              "del": 0,
              "kinds": {
                "code": 780,
                "tests": 1157
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 14,
                  "add": 1157,
                  "del": 0,
                  "kinds": {
                    "tests": 1157
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 14,
                      "add": 1157,
                      "del": 0,
                      "kinds": {
                        "tests": 1157
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 12,
                  "add": 780,
                  "del": 0,
                  "kinds": {
                    "code": 780
                  },
                  "system": "ids-and-names",
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 12,
                      "add": 780,
                      "del": 0,
                      "kinds": {
                        "code": 780
                      },
                      "system": "ids-and-names"
                    }
                  ]
                }
              ]
            },
            {
              "path": "bottools-core/api/",
              "files": 1,
              "add": 202,
              "del": 0,
              "kinds": {
                "dump": 202
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/dashboard.html",
          "add": 8324,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 1355,
          "del": 1401,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 1335,
          "del": 1385,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 1335,
          "del": 1385,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/plan.js",
          "add": 2679,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/plan.json",
          "add": 2676,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/ids-and-names/index.html",
          "add": 2450,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/dashboard.html",
          "add": 1269,
          "del": 273,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/plan.js",
          "add": 1268,
          "del": 272,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/plan.json",
          "add": 1268,
          "del": 272,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/plan.md",
          "add": 952,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 224,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 224,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 224,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/consequences.md",
          "add": 237,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/final-implementation.md",
          "add": 226,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/api/bottools-core.api",
          "add": 202,
          "del": 0,
          "bin": false,
          "kind": "dump",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt",
          "add": 197,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
          "add": 188,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 144,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 124,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 124,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
          "add": 109,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt",
          "add": 104,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
          "add": 98,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 50,
          "del": 47,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/IdsTest.kt",
          "add": 95,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/JobId.kt",
          "add": 86,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/AccountKind.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/GameId.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/PluginId.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SettingKey.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SubscriptionKind.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
          "add": 76,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/ids-and-names/workspace.dsl",
          "add": 72,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
          "add": 70,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/id/NameKind.kt",
          "add": 62,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/IdsDeterministicTest.kt",
          "add": 56,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/id/IdKind.kt",
          "add": 55,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstantTest.kt",
          "add": 47,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/id/IdsJdaIntegrationTest.kt",
          "add": 39,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
          "add": 36,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/ChannelId.kt",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/GuildId.kt",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/MessageId.kt",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/RoleId.kt",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/UserId.kt",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "ids-and-names"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/IdsGatingTest.kt",
          "add": 29,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/architecture.md",
          "add": 15,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/ids-and-names/state.json",
          "add": 11,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 7,
        "add": 32,
        "del": 18
      }
    }
  },
  "systems": [
    {
      "slug": "ids-and-names",
      "name": "Ids and names",
      "slot": 9,
      "top": "Ids and names",
      "status": "built",
      "board": "docs/dashboards/ids-and-names/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-22T18:17:50Z",
    "updated": "2026-12-22T18:17:50Z",
    "detail": "Landed in PR #77.",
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
        "text": "Is 0 an id? Do the five ids accept every Long, or refuse 0?",
        "options": [
          "Every Long is an id",
          "0 is not an id and the constructor throws (recommended)"
        ],
        "answer": "0 is not an id: each of the five constructors refuses it and throws.",
        "asked": "2026-12-22T15:33:09Z",
        "answered": "2026-12-22T16:12:01Z"
      },
      {
        "text": "Are the five ids Comparable, and if so in which order?",
        "options": [
          "Not Comparable in this unit (recommended)",
          "Comparable by signed Long",
          "Comparable by unsigned value"
        ],
        "answer": "Not Comparable in this unit.",
        "asked": "2026-12-22T15:33:09Z",
        "answered": "2026-12-22T16:12:01Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "The grammar",
        "state": "done",
        "rows": [
          "grammar",
          "grammar-tests"
        ],
        "brief": "Adds the one validator every name is checked by, with its input-to-output tables.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "NameSyntax",
            "state": "done",
            "finished": "2026-12-22T16:47:54Z"
          },
          {
            "id": "b",
            "name": "Its deterministic tests",
            "state": "done",
            "finished": "2026-12-22T16:47:58Z"
          }
        ],
        "started": "2026-12-22T16:46:22Z",
        "finished": "2026-12-22T16:48:32Z",
        "report": "NameSyntax, the internal validator of the names' grammar, is in bottools-core's id package with its phrase, its constructor check and its parse; its deterministic tables pass (12 tests) and bottools-core's check is green, the ABI dump unchanged."
      },
      {
        "id": "s2",
        "name": "The five ids",
        "state": "done",
        "rows": [
          "ids",
          "abi-dump-and-version"
        ],
        "brief": "Adds the five snowflake ids that refuse zero and print unsigned, with their tests and their entries in the ABI dump.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The five value classes",
            "state": "done",
            "finished": "2026-12-22T16:49:05Z"
          },
          {
            "id": "b",
            "name": "The shared test table",
            "state": "done",
            "finished": "2026-12-22T16:49:23Z"
          },
          {
            "id": "c",
            "name": "Component and deterministic tests",
            "state": "done",
            "finished": "2026-12-22T16:49:55Z"
          },
          {
            "id": "d",
            "name": "The gating smoke case",
            "state": "done",
            "finished": "2026-12-22T16:50:09Z"
          },
          {
            "id": "e",
            "name": "The JDA integration test",
            "state": "done",
            "finished": "2026-12-22T16:50:27Z"
          },
          {
            "id": "f",
            "name": "The ABI dump",
            "state": "done",
            "finished": "2026-12-22T16:50:59Z"
          }
        ],
        "started": "2026-12-22T16:48:32Z",
        "finished": "2026-12-22T16:51:04Z",
        "report": "GuildId, UserId, ChannelId, RoleId and MessageId are value classes over a Long that refuse 0 and print the unsigned decimal JDA's getId() prints; their component, deterministic, gating and JDA integration tests pass, the ABI dump gains the five final classes and nothing else, and bottools-core's check is green."
      },
      {
        "id": "s3",
        "name": "The six names",
        "state": "done",
        "rows": [
          "names",
          "parse",
          "grammar-tests",
          "abi-dump-and-version"
        ],
        "brief": "Adds the six validated names with a constructor for literals and a parse for data, with their tests and their entries in the ABI dump.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The six value classes",
            "state": "done",
            "finished": "2026-12-22T16:51:42Z"
          },
          {
            "id": "b",
            "name": "The shared test tables",
            "state": "done",
            "finished": "2026-12-22T16:51:59Z"
          },
          {
            "id": "c",
            "name": "Component tests",
            "state": "done",
            "finished": "2026-12-22T16:53:18Z"
          },
          {
            "id": "d",
            "name": "Deterministic tests",
            "state": "done",
            "finished": "2026-12-22T16:53:39Z"
          },
          {
            "id": "e",
            "name": "The gating smoke case",
            "state": "done",
            "finished": "2026-12-22T16:53:56Z"
          },
          {
            "id": "f",
            "name": "The ABI dump",
            "state": "done",
            "finished": "2026-12-22T16:54:19Z"
          }
        ],
        "started": "2026-12-22T16:51:04Z",
        "finished": "2026-12-22T16:54:23Z",
        "report": "SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey are comparable value classes over text in the one grammar, with a throwing constructor for literals and a parse on a public companion that returns a ValueFormatException failure; their component, deterministic and gating tests pass, the ABI dump gains the six classes and their companions and nothing for the internal validator, and bottools-core's check is green."
      },
      {
        "id": "s4",
        "name": "Robustness of the names",
        "state": "done",
        "rows": [
          "grammar-tests"
        ],
        "brief": "Pins that an oversized or hostile text fails cleanly and that no failure carries the input.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The nonfunctional tests",
            "state": "done",
            "finished": "2026-12-22T16:55:10Z"
          }
        ],
        "started": "2026-12-22T16:54:23Z",
        "finished": "2026-12-22T16:55:14Z",
        "report": "The names' parse is pinned in the nonfunctional set: inputs of a million characters fail cleanly with a short message, no failure or exception shows any part of its input, eight threads get the single-thread results, and an oversized input costs within 20 times one just past the bound. All four cases pass."
      },
      {
        "id": "s5",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "README",
            "state": "done",
            "finished": "2026-12-22T16:55:28Z"
          },
          {
            "id": "b",
            "name": "CHANGELOG",
            "state": "done",
            "finished": "2026-12-22T16:55:36Z"
          },
          {
            "id": "c",
            "name": "CONTRIBUTING",
            "state": "done",
            "finished": "2026-12-22T16:55:41Z"
          }
        ],
        "started": "2026-12-22T16:55:14Z",
        "finished": "2026-12-22T16:55:45Z",
        "report": "The README names the five snowflake ids and the six validated names among what bottools-core holds, the CHANGELOG's Unreleased section adds them under Added, and CONTRIBUTING's module table lists them in bottools-core's contents."
      },
      {
        "id": "s6",
        "name": "Verification",
        "state": "done",
        "rows": [],
        "brief": "Runs every check and test the change exercises.",
        "kind": "check",
        "steps": [
          {
            "id": "a",
            "name": "Run the commands of section 8.7",
            "state": "done",
            "finished": "2026-12-22T16:57:15Z"
          }
        ],
        "started": "2026-12-22T16:55:45Z",
        "finished": "2026-12-22T16:57:21Z",
        "report": "Every check of section 8.7 passes: bottools-core's check (detekt, apiCheck, Dokka, the published-artifact checks and every test set), a final apiDump that leaves the dump unchanged, each set's own task with its new classes (gating 2, component 5, deterministic 3, integration 1, nonfunctional 1), the umbrella's sources and javadoc jar checks with the docs aggregate, and the test compiles of bottools-data-sqlite and bottools-stats. Two deviations are recorded in final-implementation.md: the JDA integration test builds ISnowflake as a lambda, and the two shared test tables print their type name.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-22T18:17:50Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-22T15:20:20Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-22T15:20:20Z",
          "ended": "2026-12-22T15:33:09Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-22T15:20:20Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "Is 0 an id? Do the five ids accept every Long, or refuse 0?",
              "options": [
                "Every Long is an id",
                "0 is not an id and the constructor throws (recommended)"
              ],
              "answer": "0 is not an id: each of the five constructors refuses it and throws.",
              "asked": "2026-12-22T15:33:09Z",
              "answered": "2026-12-22T16:12:01Z"
            },
            {
              "text": "Are the five ids Comparable, and if so in which order?",
              "options": [
                "Not Comparable in this unit (recommended)",
                "Comparable by signed Long",
                "Comparable by unsigned value"
              ],
              "answer": "Not Comparable in this unit.",
              "asked": "2026-12-22T15:33:09Z",
              "answered": "2026-12-22T16:12:01Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-22T16:12:01Z",
          "ended": "2026-12-22T16:14:53Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-22T16:12:01Z"
          },
          "detail": "0 is not an id: the five constructors refuse it. The ids are not Comparable in this unit.",
          "interview": [
            {
              "text": "Is 0 an id? Do the five ids accept every Long, or refuse 0?",
              "options": [
                "Every Long is an id",
                "0 is not an id and the constructor throws (recommended)"
              ],
              "answer": "0 is not an id: each of the five constructors refuses it and throws.",
              "asked": "2026-12-22T15:33:09Z",
              "answered": "2026-12-22T16:12:01Z"
            },
            {
              "text": "Are the five ids Comparable, and if so in which order?",
              "options": [
                "Not Comparable in this unit (recommended)",
                "Comparable by signed Long",
                "Comparable by unsigned value"
              ],
              "answer": "Not Comparable in this unit.",
              "asked": "2026-12-22T15:33:09Z",
              "answered": "2026-12-22T16:12:01Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-22T16:14:53Z",
          "ended": "2026-12-22T16:45:23Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-22T16:43:45Z"
          },
          "detail": "The consequences record a larger core ABI dump with no new dependency and no version change, no existing code to adopt the types, the contracts the later units of the phase build on, the gaps the design leaves open and the follow-ups, among them the owner constants in their modules and a dated note on the phase design.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-22T16:14:53Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-22T16:14:53Z",
                "finished": "2026-12-22T16:17:51Z",
                "report": "The slice holds against the code as it stands, with the parse failure on main as the failure foundations built it and no existing caller to adopt the new types; an id is never zero, the ids take no natural order, and nothing needed research beyond the phase's own."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-22T16:17:51Z",
                "finished": "2026-12-22T16:30:05Z",
                "report": "The draft holds the five ids that refuse zero and print unsigned, the six names with their checking constructor and a parse that never throws, one internal validator that takes the length bound, tests in the gating, component, deterministic, integration and nonfunctional sets, and the README, changelog and contributing updates."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-22T16:30:05Z",
                "finished": "2026-12-22T16:38:22Z",
                "report": "The plan holds against the code on main and the landed failure foundations; the owner-prefix wording of the names' KDoc, the list of checks to run and the year a snowflake first sets the sign bit were corrected in place, and the plan is accepted.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-22T16:38:22Z",
                "finished": "2026-12-22T16:43:45Z",
                "report": "The consequences record a larger core ABI dump with no new dependency and no version change, no existing code to adopt the types, the contracts the later units of the phase build on, the gaps the design leaves open and the follow-ups, among them the owner constants in their modules and a dated note on the phase design."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-22T16:43:45Z",
                "finished": "2026-12-22T16:45:23Z",
                "report": "The plan is complete: five ids and six names in bottools-core, checked by one internal grammar, with nothing left to decide."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-22T16:45:23Z",
          "ended": "2026-12-22T16:46:22Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-22T16:45:23Z"
          },
          "detail": "The plan is complete: five ids and six names in bottools-core, checked by one internal grammar, with nothing left to decide.",
          "branch": "feat/issue-66-ids-and-validated-names"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-22T16:46:22Z",
          "ended": "2026-12-22T16:57:47Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T16:57:21Z",
            "note": "s6 reported done; Quality Review next"
          },
          "detail": "Every check of section 8.7 passes: bottools-core's check (detekt, apiCheck, Dokka, the published-artifact checks and every test set), a final apiDump that leaves the dump unchanged, each set's own task with its new classes (gating 2, component 5, deterministic 3, integration 1, nonfunctional 1), the umbrella's sources and javadoc jar checks with the docs aggregate, and the test compiles of bottools-data-sqlite and bottools-stats. Two deviations are recorded in final-implementation.md: the JDA integration test builds ISnowflake as a lambda, and the two shared test tables print their type name.",
          "stages": [
            {
              "id": "s1",
              "name": "The grammar",
              "state": "done",
              "rows": [
                "grammar",
                "grammar-tests"
              ],
              "brief": "Adds the one validator every name is checked by, with its input-to-output tables.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "NameSyntax",
                  "state": "done",
                  "finished": "2026-12-22T16:47:54Z"
                },
                {
                  "id": "b",
                  "name": "Its deterministic tests",
                  "state": "done",
                  "finished": "2026-12-22T16:47:58Z"
                }
              ],
              "started": "2026-12-22T16:46:22Z",
              "finished": "2026-12-22T16:48:32Z",
              "report": "NameSyntax, the internal validator of the names' grammar, is in bottools-core's id package with its phrase, its constructor check and its parse; its deterministic tables pass (12 tests) and bottools-core's check is green, the ABI dump unchanged."
            },
            {
              "id": "s2",
              "name": "The five ids",
              "state": "done",
              "rows": [
                "ids",
                "abi-dump-and-version"
              ],
              "brief": "Adds the five snowflake ids that refuse zero and print unsigned, with their tests and their entries in the ABI dump.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The five value classes",
                  "state": "done",
                  "finished": "2026-12-22T16:49:05Z"
                },
                {
                  "id": "b",
                  "name": "The shared test table",
                  "state": "done",
                  "finished": "2026-12-22T16:49:23Z"
                },
                {
                  "id": "c",
                  "name": "Component and deterministic tests",
                  "state": "done",
                  "finished": "2026-12-22T16:49:55Z"
                },
                {
                  "id": "d",
                  "name": "The gating smoke case",
                  "state": "done",
                  "finished": "2026-12-22T16:50:09Z"
                },
                {
                  "id": "e",
                  "name": "The JDA integration test",
                  "state": "done",
                  "finished": "2026-12-22T16:50:27Z"
                },
                {
                  "id": "f",
                  "name": "The ABI dump",
                  "state": "done",
                  "finished": "2026-12-22T16:50:59Z"
                }
              ],
              "started": "2026-12-22T16:48:32Z",
              "finished": "2026-12-22T16:51:04Z",
              "report": "GuildId, UserId, ChannelId, RoleId and MessageId are value classes over a Long that refuse 0 and print the unsigned decimal JDA's getId() prints; their component, deterministic, gating and JDA integration tests pass, the ABI dump gains the five final classes and nothing else, and bottools-core's check is green."
            },
            {
              "id": "s3",
              "name": "The six names",
              "state": "done",
              "rows": [
                "names",
                "parse",
                "grammar-tests",
                "abi-dump-and-version"
              ],
              "brief": "Adds the six validated names with a constructor for literals and a parse for data, with their tests and their entries in the ABI dump.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The six value classes",
                  "state": "done",
                  "finished": "2026-12-22T16:51:42Z"
                },
                {
                  "id": "b",
                  "name": "The shared test tables",
                  "state": "done",
                  "finished": "2026-12-22T16:51:59Z"
                },
                {
                  "id": "c",
                  "name": "Component tests",
                  "state": "done",
                  "finished": "2026-12-22T16:53:18Z"
                },
                {
                  "id": "d",
                  "name": "Deterministic tests",
                  "state": "done",
                  "finished": "2026-12-22T16:53:39Z"
                },
                {
                  "id": "e",
                  "name": "The gating smoke case",
                  "state": "done",
                  "finished": "2026-12-22T16:53:56Z"
                },
                {
                  "id": "f",
                  "name": "The ABI dump",
                  "state": "done",
                  "finished": "2026-12-22T16:54:19Z"
                }
              ],
              "started": "2026-12-22T16:51:04Z",
              "finished": "2026-12-22T16:54:23Z",
              "report": "SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey are comparable value classes over text in the one grammar, with a throwing constructor for literals and a parse on a public companion that returns a ValueFormatException failure; their component, deterministic and gating tests pass, the ABI dump gains the six classes and their companions and nothing for the internal validator, and bottools-core's check is green."
            },
            {
              "id": "s4",
              "name": "Robustness of the names",
              "state": "done",
              "rows": [
                "grammar-tests"
              ],
              "brief": "Pins that an oversized or hostile text fails cleanly and that no failure carries the input.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The nonfunctional tests",
                  "state": "done",
                  "finished": "2026-12-22T16:55:10Z"
                }
              ],
              "started": "2026-12-22T16:54:23Z",
              "finished": "2026-12-22T16:55:14Z",
              "report": "The names' parse is pinned in the nonfunctional set: inputs of a million characters fail cleanly with a short message, no failure or exception shows any part of its input, eight threads get the single-thread results, and an oversized input costs within 20 times one just past the bound. All four cases pass."
            },
            {
              "id": "s5",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "README",
                  "state": "done",
                  "finished": "2026-12-22T16:55:28Z"
                },
                {
                  "id": "b",
                  "name": "CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-22T16:55:36Z"
                },
                {
                  "id": "c",
                  "name": "CONTRIBUTING",
                  "state": "done",
                  "finished": "2026-12-22T16:55:41Z"
                }
              ],
              "started": "2026-12-22T16:55:14Z",
              "finished": "2026-12-22T16:55:45Z",
              "report": "The README names the five snowflake ids and the six validated names among what bottools-core holds, the CHANGELOG's Unreleased section adds them under Added, and CONTRIBUTING's module table lists them in bottools-core's contents."
            },
            {
              "id": "s6",
              "name": "Verification",
              "state": "done",
              "rows": [],
              "brief": "Runs every check and test the change exercises.",
              "kind": "check",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the commands of section 8.7",
                  "state": "done",
                  "finished": "2026-12-22T16:57:15Z"
                }
              ],
              "started": "2026-12-22T16:55:45Z",
              "finished": "2026-12-22T16:57:21Z",
              "report": "Every check of section 8.7 passes: bottools-core's check (detekt, apiCheck, Dokka, the published-artifact checks and every test set), a final apiDump that leaves the dump unchanged, each set's own task with its new classes (gating 2, component 5, deterministic 3, integration 1, nonfunctional 1), the umbrella's sources and javadoc jar checks with the docs aggregate, and the test compiles of bottools-data-sqlite and bottools-stats. Two deviations are recorded in final-implementation.md: the JDA integration test builds ISnowflake as a lambda, and the two shared test tables print their type name.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-22T16:57:47Z",
          "ended": "2026-12-22T17:01:07Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T16:57:47Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "date": "2026-12-22",
              "at": "2026-12-22T17:01:07Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/ca070e8d/tests/index.html"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-22T17:01:07Z",
          "ended": "2026-12-22T18:00:15Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-22T17:56:01Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Review the documentation",
                "state": "done",
                "started": "2026-12-22T17:01:07Z",
                "finished": "2026-12-22T17:10:27Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile the documentation",
                "state": "done",
                "started": "2026-12-22T17:10:27Z",
                "finished": "2026-12-22T17:21:03Z"
              },
              {
                "id": "dokka-check",
                "name": "Check Dokka",
                "state": "done",
                "started": "2026-12-22T17:21:03Z",
                "finished": "2026-12-22T17:21:32Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan",
                "state": "done",
                "started": "2026-12-22T17:21:32Z",
                "finished": "2026-12-22T17:42:12Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-22T17:42:12Z",
                "finished": "2026-12-22T17:42:53Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T17:42:53Z",
                "finished": "2026-12-22T17:52:06Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-22T17:52:06Z",
                "finished": "2026-12-22T17:56:01Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-22T18:00:15Z",
          "ended": "2026-12-22T18:01:05Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-22T18:00:15Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-22T18:01:05Z",
          "ended": "2026-12-22T18:17:50Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-22T18:15:03Z"
          },
          "detail": "Landed in PR #77."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "approved",
        "date": "2026-12-22",
        "at": "2026-12-22T17:01:07Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/ca070e8d/tests/index.html"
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
        "since": "2026-12-22T15:33:09Z",
        "ended": "2026-12-22T16:12:01Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Review the documentation",
          "state": "done",
          "started": "2026-12-22T17:01:07Z",
          "finished": "2026-12-22T17:10:27Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile the documentation",
          "state": "done",
          "started": "2026-12-22T17:10:27Z",
          "finished": "2026-12-22T17:21:03Z"
        },
        {
          "id": "dokka-check",
          "name": "Check Dokka",
          "state": "done",
          "started": "2026-12-22T17:21:03Z",
          "finished": "2026-12-22T17:21:32Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan",
          "state": "done",
          "started": "2026-12-22T17:21:32Z",
          "finished": "2026-12-22T17:42:12Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-22T17:42:12Z",
          "finished": "2026-12-22T17:42:53Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-22T17:42:53Z",
          "finished": "2026-12-22T17:52:06Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-22T17:52:06Z",
          "finished": "2026-12-22T17:56:01Z"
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
      "note": "written on this board at sized from #4's research summary (identifiers and names), its findings on settings and names and on the binary surface, and architecture §2.1, with this unit's row in §13.1"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.3, its non-goals (§4) and alternatives (§12), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-22",
      "ref": "plan.md",
      "note": "six stages, from the grammar to the verification, with the consequences; the plan adds the options it weighed on accepting `0` and ordering the ids, serializers in core, a regular expression for the grammar, factories for Java callers, a test class per type and a cross-module test of `parse`"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-22",
      "ref": "PR #77",
      "note": "merged as 3a97b4a"
    }
  ],
  "trail": [
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Two decisions on the ids: whether 0 is a valid id, and whether ids are Comparable)"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The slice holds against the code as it stands, with the parse failure on main as the failure foundations built it and no existing caller to adopt the new types; an id is never zero, the ids take no natural order, and nothing needed research beyond the phase's own."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft holds the five ids that refuse zero and print unsigned, the six names with their checking constructor and a parse that never throws, one internal validator that takes the length bound, tests in the gating, component, deterministic, integration and nonfunctional sets, and the README, changelog and contributing updates."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds against the code on main and the landed failure foundations; the owner-prefix wording of the names' KDoc, the list of checks to run and the year a snowflake first sets the sign bit were corrected in place, and the plan is accepted."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record a larger core ABI dump with no new dependency and no version change, no existing code to adopt the types, the contracts the later units of the phase build on, the gaps the design leaves open and the follow-ups, among them the owner constants in their modules and a dated note on the phase design."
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
      "label": "Branch `feat/issue-66-ids-and-validated-names` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s1 done; s2 current: The five ids"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s2 done; s3 current: The six names"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s3 done; s4 current: Robustness of the names"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s4 done; s5 current: Documents"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s5 done; s6 current: Verification"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: approved"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Review the documentation current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile the documentation current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Check Dokka current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile the plan current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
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
      "label": "Landed in PR #77, merge 3a97b4a",
      "ref": "PR #77"
    }
  ],
  "rows": [
    {
      "id": "ids",
      "group": "Code",
      "name": "The five ids",
      "system": "ids-and-names",
      "where": "`bottools-core`: `com.spartanlabs.bottools.id`",
      "gap": {
        "kind": "missing",
        "summary": "No type names a Discord snowflake. The module's public surface holds no id, so a port could take a guild, a user or a channel only as a bare `Long`, and the compiler would let one pass for another.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — the ABI dump holds the markers, the failure base and the `Result` helpers, and no id",
          "`../research/README.md:599` — the ids stay value classes over `Long`, printed unsigned",
          "`../research/implementation-opt-in-and-binary-surface.md:156` — moving or renaming an id class changes the JVM name of every method that takes it"
        ],
        "source": "../research/README.md, Identifiers and names",
        "link": "../research/README.md#identifiers-and-names"
      },
      "options": [
        {
          "id": "value-classes-over-long",
          "name": "`GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId` as value classes over `Long`, printed unsigned, their package and names fixed now",
          "verdict": "accepted",
          "why": "The compiler rejects a `UserId` passed as a `GuildId`, boxing costs what a `Long` already costs in a collection, and the JVM name of every port method that takes an id embeds the id's qualified name.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-ids-and-names"
        },
        {
          "id": "bare-long",
          "name": "Bare `Long` snowflakes on the ports",
          "verdict": "declined",
          "why": "Nothing would stop a user id from being passed where a guild id belongs.",
          "source": "../../research/idiomatic-kotlin-api-shape.md F4",
          "link": "../../research/idiomatic-kotlin-api-shape.md#f4-identifiers-consensus-on-mechanics-practice-on-choice"
        },
        {
          "id": "one-snowflake-class",
          "name": "One `Snowflake` class for every kind of entity, as Kord has",
          "verdict": "declined",
          "why": "One type for every kind gives up the check that keeps a user id out of a guild id's place, and the research found no stated reason for Kord's choice.",
          "source": "../../research/idiomatic-kotlin-api-shape.md F4",
          "link": "../../research/idiomatic-kotlin-api-shape.md#f4-identifiers-consensus-on-mechanics-practice-on-choice"
        },
        {
          "id": "jda-conversions-in-core",
          "name": "JDA types, or conversion functions to and from them, in core",
          "verdict": "declined",
          "why": "Core names no JDA type, and a conversion is one call each way through the public constructor and `value` (`GuildId(guild.idLong)`).",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-ids-and-names"
        },
        {
          "id": "zero-accepted",
          "name": "Every `Long` an id, `0` included",
          "verdict": "declined",
          "why": "`0` is how JDA and the stored data mark an absent id, which the design models as a sealed absence; a rule that refuses `0` can loosen in a later release, while accepting it now would be fixed for good.",
          "source": "plan.md §1",
          "link": "plan.md#1-requirements"
        },
        {
          "id": "comparable-ids",
          "name": "The ids `Comparable`, by the signed or the unsigned `Long`",
          "verdict": "declined",
          "why": "It would fix a choice between the two orders before any port has needed one; the ports order ids by `value` with comparators of their own, and an order can be added later as an additive change.",
          "source": "plan.md §4",
          "link": "plan.md#no-natural-order-of-ids"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId` are value classes over `Long` in `com.spartanlabs.bottools.id`, each in its own file.",
            "ref": "plan.md#61-the-five-ids",
            "excerpt": {
              "ref": "plan.md#61-the-five-ids",
              "heading": "6.1 The five ids",
              "paragraph": "Stage s2. Each of the five is its own file, in the pattern below, `GuildId.kt` shown. They differ only in their name, the type named in the constructor's message and the example in the KDoc.",
              "hash": "f01eeda4b4e7"
            }
          },
          {
            "text": "The constructor throws `IllegalArgumentException` for `0`, with a constant message naming the type.",
            "ref": "plan.md#61-the-five-ids",
            "excerpt": {
              "ref": "plan.md#61-the-five-ids",
              "heading": "6.1 The five ids",
              "paragraph": "Stage s2. Each of the five is its own file, in the pattern below, `GuildId.kt` shown. They differ only in their name, the type named in the constructor's message and the example in the KDoc.",
              "hash": "f01eeda4b4e7"
            }
          },
          {
            "text": "Every other `Long` is accepted, a negative one, whose sign bit is set, included.",
            "ref": "plan.md#61-the-five-ids",
            "excerpt": {
              "ref": "plan.md#61-the-five-ids",
              "heading": "6.1 The five ids",
              "paragraph": "Stage s2. Each of the five is its own file, in the pattern below, `GuildId.kt` shown. They differ only in their name, the type named in the constructor's message and the example in the KDoc.",
              "hash": "f01eeda4b4e7"
            }
          },
          {
            "text": "`toString()` prints the unsigned decimal, as JDA's `getId()` does.",
            "ref": "plan.md#61-the-five-ids",
            "excerpt": {
              "ref": "plan.md#61-the-five-ids",
              "heading": "6.1 The five ids",
              "paragraph": "Stage s2. Each of the five is its own file, in the pattern below, `GuildId.kt` shown. They differ only in their name, the type named in the constructor's message and the example in the KDoc.",
              "hash": "f01eeda4b4e7"
            }
          },
          {
            "text": "An id has no companion and no `parse`.",
            "ref": "plan.md#61-the-five-ids",
            "excerpt": {
              "ref": "plan.md#61-the-five-ids",
              "heading": "6.1 The five ids",
              "paragraph": "Stage s2. Each of the five is its own file, in the pattern below, `GuildId.kt` shown. They differ only in their name, the type named in the constructor's message and the example in the KDoc.",
              "hash": "f01eeda4b4e7"
            }
          },
          {
            "text": "The ids are not `Comparable`.",
            "ref": "plan.md#no-natural-order-of-ids",
            "excerpt": {
              "ref": "plan.md#no-natural-order-of-ids",
              "heading": "No natural order of ids",
              "paragraph": "The ids are not `Comparable`. A natural order can be added later as an additive change; until then the ports order ids by `value` through comparators of their own (architecture §7.6: \"ids by their stored `Long`\", which is the signed order). Adding `Comparable` now would fix a choice between the signed and the unsigned order before any port has needed one.",
              "hash": "d4a3c33d89e2"
            }
          },
          {
            "text": "Core adds no conversion to or from JDA: the constructor and `value` are the one call each way.",
            "ref": "plan.md#no-jda-conversion-functions",
            "excerpt": {
              "ref": "plan.md#no-jda-conversion-functions",
              "heading": "No JDA conversion functions",
              "paragraph": "No `Guild.toGuildId()`, `Long?.toChannelIdOrNull()` or similar, and no JDA type in any signature. One call each way is the whole conversion, and an application that meets JDA's `0` tests for it where it knows what the absence means.",
              "hash": "74bc33c9846a"
            }
          }
        ],
        "defense": "Five value classes over `Long` give each kind of entity its own type at the cost a `Long` already has, so the compiler keeps a user id out of a guild id's place. Refusing `0` keeps JDA's and the stored data's mark of an absence out of the type, a rule that can loosen later where accepting `0` would be fixed for good, and the unsigned print matches what JDA and Discord show. With no companion, no `parse`, no order and no JDA type, the ids leave reading text to the codecs and ordering to the ports, each of which can be added later without breaking a caller.",
        "steps": [
          {
            "id": "s2.a",
            "what": "Add the five ids, each in its own file: a value class over `Long` whose `init` refuses `0` with a constant message naming the type, whose `toString()` is the unsigned decimal, and whose KDoc names its own JDA call.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/GuildId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/UserId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/ChannelId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/RoleId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/MessageId.kt"
            ],
            "check": "`./gradlew :bottools-core:check` (detekt, and Dokka with `failOnWarning`)",
            "link": "plan.md#61-the-five-ids"
          },
          {
            "id": "s2.b",
            "what": "Add the shared table `IdKind`, which lists the five ids by name, in a support package that no test set's task selects.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/id/IdKind.kt"
            ],
            "check": "the component, deterministic and gating tests of the ids iterate it",
            "link": "plan.md#8-the-tests"
          }
        ],
        "tests": [
          "component — `IdsTest` (new): for each of the five, `0` throws with the constant message naming the type; `1`, `-1`, `Long.MAX_VALUE` and `Long.MIN_VALUE` are kept; equality follows the `Long` and never crosses two types; the class is a final value class with no companion, no `parse` and no `Comparable`",
          "deterministic — `IdsDeterministicTest` (new): the print table, `-1` printing `18446744073709551615`, the acceptance table and the rejection table with its literal messages",
          "gating — `IdsGatingTest` (new): each id keeps `-1`, prints it unsigned and refuses `0`",
          "integration — `IdsJdaIntegrationTest` (new): against JDA's own `ISnowflake`, each id's `toString()` equals `getId()`, and the one call each way loses nothing"
        ],
        "risks": [
          "JDA's `0` passed straight to a constructor, such as the parent-category id of a channel that has none, throws: each id's KDoc says so, and the absence is the caller's to model",
          "An id's print and its order disagree once the sign bit is set: `toString()` is unsigned and the ports order by the signed `value`; the two agree for every snowflake until its timestamp reaches the sign bit, around 2084"
        ],
        "source": "plan.md §6.1, §6.4, §8",
        "link": "plan.md#61-the-five-ids"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId` are value classes over `Long` in `com.spartanlabs.bottools.id`, each in its own file.",
            "state": "as-planned"
          },
          {
            "text": "Each constructor throws `IllegalArgumentException` for `0`, with a constant message naming its type, such as `A GuildId is never 0`.",
            "state": "as-planned"
          },
          {
            "text": "Every other `Long` is accepted, `-1` and `Long.MIN_VALUE` included, as the component and deterministic tests pin.",
            "state": "as-planned"
          },
          {
            "text": "`toString()` is `value.toULong().toString()`, and the integration test finds it equal to `getId()` of JDA's own `ISnowflake`.",
            "state": "as-planned"
          },
          {
            "text": "No id has a companion or a `parse`.",
            "state": "as-planned"
          },
          {
            "text": "No id implements `Comparable`.",
            "state": "as-planned"
          },
          {
            "text": "The five files name no JDA type and add no conversion: the constructor and `value` are the one call each way.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`IdsJdaIntegrationTest` builds JDA's `ISnowflake` as the lambda `ISnowflake { idLong }`, not the object literal overriding `getIdLong()` that plan §8.4 gives.",
            "why": "detekt's `ObjectLiteralToLambda` rule rejects an object literal with one method of a Java functional interface in test sources; the lambda is the same single implementation of `getIdLong()`, with `getId()` and `getTimeCreated()` left as JDA's defaults.",
            "when": "recorded at stage s6, Verification"
          },
          {
            "what": "The shared test table `IdKind` overrides `toString()` to return its `typeName`, which plan §8's shared support does not give it.",
            "why": "The assertion messages of the tests that iterate `IdKind.ALL` then name the type a failing row belongs to; the constructor parameters and `ALL` are as the plan gives them.",
            "when": "recorded at stage s6, Verification"
          }
        ]
      }
    },
    {
      "id": "names",
      "group": "Code",
      "name": "The six stored names",
      "system": "ids-and-names",
      "where": "`bottools-core`: `com.spartanlabs.bottools.id`",
      "gap": {
        "kind": "missing",
        "summary": "No stored name has a type. Nothing types a subscription kind, a game, an account kind, a plugin, a job or a setting key, so the ports would key their rows by open strings, where a difference in case alone makes two rows.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — no name type in the module's public surface",
          "`../research/settings-and-names.md:149` — SQLite compares text bytewise, so `Dota2.Matches` and `dota2.matches` would be two subscription kinds",
          "`../research/settings-and-names.md:161` — a port that took a raw `String` for a setting key would reintroduce the open string the other ports avoid"
        ],
        "source": "../research/README.md, Identifiers and names",
        "link": "../research/README.md#identifiers-and-names"
      },
      "options": [
        {
          "id": "value-classes-over-text",
          "name": "`SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` as value classes over validated text, `Comparable`, with the text as `toString()`",
          "verdict": "accepted",
          "why": "The ports key data by them: account links by game and account kind, key-value rows by plugin, job state by job, settings by key; the modules that give them meaning define the values.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-ids-and-names"
        },
        {
          "id": "sealed-or-enum-names",
          "name": "Sealed name sets, or an enum, in core",
          "verdict": "declined",
          "why": "The set grows with every module, and core cannot name another module's games.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "raw-string-keys",
          "name": "Raw `String` keys on the ports",
          "verdict": "declined",
          "why": "An open string has no grammar, so a typo or a difference in case writes a row the next read does not find.",
          "source": "../research/settings-and-names.md F4",
          "link": "../research/settings-and-names.md#f4-names-value-classes-over-validated-text"
        },
        {
          "id": "serializers-in-core",
          "name": "Serializers for the ids and the names in core",
          "verdict": "declined",
          "why": "Core takes no `kotlinx-serialization` dependency: the stored form is an id's `value` and a name's text, which the storage adapters and the codecs write.",
          "source": "plan.md §4",
          "link": "plan.md#no-serialization-of-ids-or-names"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` are value classes over `String` in `com.spartanlabs.bottools.id`, each in its own file.",
            "ref": "plan.md#62-the-six-names",
            "excerpt": {
              "ref": "plan.md#62-the-six-names",
              "heading": "6.2 The six names",
              "paragraph": "Stage s3. Each of the six is its own file, in the pattern below, `GameId.kt` shown. They differ in their name and in the example the KDoc gives. Every name documents what its owner module is expected to define (the stats framework gives `GameId` and `AccountKind` their values; the plugin host gives `PluginId` its values; the job runner gives `JobId` its; the module that polls a kind defines its `SubscriptionKind`; the module that owns a setting defines its `SettingKey`).",
              "hash": "18b7ac5e9193"
            }
          },
          {
            "text": "Each name is `Comparable` by its text, which for the grammar's ASCII text is the UTF-8 byte order the storage ports pin.",
            "ref": "plan.md#62-the-six-names",
            "excerpt": {
              "ref": "plan.md#62-the-six-names",
              "heading": "6.2 The six names",
              "paragraph": "Stage s3. Each of the six is its own file, in the pattern below, `GameId.kt` shown. They differ in their name and in the example the KDoc gives. Every name documents what its owner module is expected to define (the stats framework gives `GameId` and `AccountKind` their values; the plugin host gives `PluginId` its values; the job runner gives `JobId` its; the module that polls a kind defines its `SubscriptionKind`; the module that owns a setting defines its `SettingKey`).",
              "hash": "18b7ac5e9193"
            }
          },
          {
            "text": "A name's `toString()` is its text alone.",
            "ref": "plan.md#62-the-six-names",
            "excerpt": {
              "ref": "plan.md#62-the-six-names",
              "heading": "6.2 The six names",
              "paragraph": "Stage s3. Each of the six is its own file, in the pattern below, `GameId.kt` shown. They differ in their name and in the example the KDoc gives. Every name documents what its owner module is expected to define (the stats framework gives `GameId` and `AccountKind` their values; the plugin host gives `PluginId` its values; the job runner gives `JobId` its; the module that polls a kind defines its `SubscriptionKind`; the module that owns a setting defines its `SettingKey`).",
              "hash": "18b7ac5e9193"
            }
          },
          {
            "text": "Each name has a public companion that holds `parse`.",
            "ref": "plan.md#62-the-six-names",
            "excerpt": {
              "ref": "plan.md#62-the-six-names",
              "heading": "6.2 The six names",
              "paragraph": "Stage s3. Each of the six is its own file, in the pattern below, `GameId.kt` shown. They differ in their name and in the example the KDoc gives. Every name documents what its owner module is expected to define (the stats framework gives `GameId` and `AccountKind` their values; the plugin host gives `PluginId` its values; the job runner gives `JobId` its; the module that polls a kind defines its `SubscriptionKind`; the module that owns a setting defines its `SettingKey`).",
              "hash": "18b7ac5e9193"
            }
          },
          {
            "text": "A module that owns a name's values extends its companion, so a constant reads as `GameId.Dota2` at the call site.",
            "ref": "plan.md#62-the-six-names",
            "excerpt": {
              "ref": "plan.md#62-the-six-names",
              "heading": "6.2 The six names",
              "paragraph": "Stage s3. Each of the six is its own file, in the pattern below, `GameId.kt` shown. They differ in their name and in the example the KDoc gives. Every name documents what its owner module is expected to define (the stats framework gives `GameId` and `AccountKind` their values; the plugin host gives `PluginId` its values; the job runner gives `JobId` its; the module that polls a kind defines its `SubscriptionKind`; the module that owns a setting defines its `SettingKey`).",
              "hash": "18b7ac5e9193"
            }
          }
        ],
        "defense": "The six names key the ports' rows, and a value class over validated text lets the compiler tell a game from a plugin while the store holds nothing but the text. Their natural order is the text's, which for the grammar's ASCII is the UTF-8 byte order the storage ports pin, so a store needs no comparator of its own for them. A public companion holds `parse` and is the seam an owning module extends with its constants, so `GameId.Dota2` reads like a member while core names no game.",
        "steps": [
          {
            "id": "s3.a",
            "what": "Add the six names, each in its own file: a value class over `String` whose `init` calls the validator at 64, with `compareTo` and `toString()` on the text and a public companion holding `parse`, and KDoc on the grammar, the two ways in and who defines constants.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SubscriptionKind.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/GameId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/AccountKind.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/PluginId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/JobId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SettingKey.kt"
            ],
            "check": "`./gradlew :bottools-core:check` (detekt, and Dokka with `failOnWarning`)",
            "link": "plan.md#62-the-six-names"
          },
          {
            "id": "s3.b",
            "what": "Add the shared table `NameKind`, which lists the six names by name, beside `IdKind`.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/id/NameKind.kt"
            ],
            "check": "the component, deterministic, gating and nonfunctional tests of the names iterate it",
            "link": "plan.md#8-the-tests"
          }
        ],
        "tests": [
          "component — `NameComparisonTest` (new): `compareTo` follows the text's order, equality and `hashCode` follow the text and never cross two types, and `toString()` is the text alone",
          "component — `NameConstantTest` (new): a constant declared with a getter on each companion, from another package, reads as `GameId.Example` and equals what `parse` gives",
          "gating — `NamesGatingTest` (new): each name builds `dota2.matches`, parses it back, orders `a` before `b` and refuses `Dota2`"
        ],
        "risks": [
          "A name's natural order equals the UTF-8 byte order only while the grammar is ASCII: a loosening beyond it changes `compareTo`, and the stores' text order with it, in the same release",
          "A constant written with a getter checks its literal at each read and fails there, and one kept in a private top-level `val` fails at class initialisation: the owning module's test reads each constant"
        ],
        "source": "plan.md §6.2, §8",
        "link": "plan.md#62-the-six-names"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` were built as `@JvmInline` value classes over `String` in `com.spartanlabs.bottools.id`, each in its own file.",
            "state": "as-planned"
          },
          {
            "text": "Each implements `Comparable` of its own type, its `compareTo` the texts' own comparison, which `NamesDeterministicTest` finds equal to the unsigned UTF-8 byte order for the grammar's text.",
            "state": "as-planned"
          },
          {
            "text": "A name's `toString()` returns its text alone, as `NameComparisonTest` checks.",
            "state": "as-planned"
          },
          {
            "text": "Each name has a public companion holding `parse`, and the ABI dump lists the six `Companion` classes.",
            "state": "as-planned"
          },
          {
            "text": "Core defines no constant: each companion's KDoc shows the owner's extension property, such as `GameId.Dota2`, and `NameConstantTest` reads a constant defined so on each companion as the parsed name.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "grammar",
      "group": "Code",
      "name": "The one grammar for names",
      "system": "ids-and-names",
      "where": "`bottools-core`: `com.spartanlabs.bottools.id`, internal",
      "gap": {
        "kind": "missing",
        "summary": "No grammar says what a stored name may be. A grammar fixed after the first release could only loosen, because a stored name that no longer parses is unreadable, so it has to be right before anything is stored.",
        "evidence": [
          "`../research/settings-and-names.md:143` — three independent conventions agree on lower case, dot-delimited, no spaces",
          "`../research/settings-and-names.md:152` — 64 characters bound an index key and leave room in a Discord `custom_id`",
          "`../research/settings-and-names.md:155` — a grammar can only ever loosen"
        ],
        "source": "../research/settings-and-names.md F4",
        "link": "../research/settings-and-names.md#f4-names-value-classes-over-validated-text"
      },
      "options": [
        {
          "id": "one-internal-validator",
          "name": "One internal validator for every name and for `EventName`: segments joined by `.`, each `[a-z][a-z0-9]*(_[a-z0-9]+)*`, at most 64 characters, loosened in a later release and never tightened",
          "verdict": "accepted",
          "why": "One grammar keeps one validator, one test and one message.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-ids-and-names"
        },
        {
          "id": "per-type-grammar",
          "name": "A grammar or a segment minimum per name type",
          "verdict": "declined",
          "why": "One shared grammar is simpler to document and test; an owner prefix on a key is the runtime registry's to check against the owning plugin, not the grammar's.",
          "source": "../research/settings-and-names.md F4",
          "link": "../research/settings-and-names.md#f4-names-value-classes-over-validated-text"
        },
        {
          "id": "narrower-event-name",
          "name": "A narrower pattern of its own for `EventName`",
          "verdict": "declined",
          "why": "The logging finding proposed one; the event names follow the shared grammar, so there is one validator and one message.",
          "source": "../research/README.md, Identifiers and names",
          "link": "../research/README.md#identifiers-and-names"
        },
        {
          "id": "upper-case-allowed",
          "name": "A grammar that allows upper case",
          "verdict": "declined",
          "why": "SQLite compares text bytewise, so two spellings of one name would be two rows; a lower-case grammar that rejects removes the class.",
          "source": "../research/settings-and-names.md F4",
          "link": "../research/settings-and-names.md#f4-names-value-classes-over-validated-text"
        },
        {
          "id": "regular-expression",
          "name": "A regular expression for the grammar",
          "verdict": "declined",
          "why": "It would need the same length check first to be safe, hides the ASCII-only intent behind character classes that are Unicode-sensitive in some modes, and puts the grammar in a string; the four-state scanner makes one pass with no engine, backtracking or recursion.",
          "source": "plan.md §6.3",
          "link": "plan.md#63-the-grammar"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One internal validator, `NameSyntax`, checks every name: one or more segments joined by `.`, each `[a-z][a-z0-9]*(_[a-z0-9]+)*`.",
            "ref": "plan.md#63-the-grammar",
            "excerpt": {
              "ref": "plan.md#63-the-grammar",
              "heading": "6.3 The grammar",
              "paragraph": "Stage s1. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt` (new). The object is `internal`: it is Internal tier, absent from the dump, and its members need no explicit visibility.",
              "hash": "4951466b3b6c"
            }
          },
          {
            "text": "A name is at most 64 characters, the dots counted.",
            "ref": "plan.md#63-the-grammar",
            "excerpt": {
              "ref": "plan.md#63-the-grammar",
              "heading": "6.3 The grammar",
              "paragraph": "Stage s1. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt` (new). The object is `internal`: it is Internal tier, absent from the dump, and its members need no explicit visibility.",
              "hash": "4951466b3b6c"
            }
          },
          {
            "text": "The length is checked before the text is scanned, so an oversized input costs one comparison.",
            "ref": "plan.md#63-the-grammar",
            "excerpt": {
              "ref": "plan.md#63-the-grammar",
              "heading": "6.3 The grammar",
              "paragraph": "Stage s1. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt` (new). The object is `internal`: it is Internal tier, absent from the dump, and its members need no explicit visibility.",
              "hash": "4951466b3b6c"
            }
          },
          {
            "text": "The validator is a hand-written scanner over ASCII, not a regular expression.",
            "ref": "plan.md#63-the-grammar",
            "excerpt": {
              "ref": "plan.md#63-the-grammar",
              "heading": "6.3 The grammar",
              "paragraph": "Stage s1. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt` (new). The object is `internal`: it is Internal tier, absent from the dump, and its members need no explicit visibility.",
              "hash": "4951466b3b6c"
            }
          },
          {
            "text": "The validator takes the length bound as a parameter, so `EventName` uses it at 64 and `DataSetName` at a longer bound of its own.",
            "ref": "plan.md#63-the-grammar",
            "excerpt": {
              "ref": "plan.md#63-the-grammar",
              "heading": "6.3 The grammar",
              "paragraph": "Stage s1. `bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt` (new). The object is `internal`: it is Internal tier, absent from the dump, and its members need no explicit visibility.",
              "hash": "4951466b3b6c"
            }
          },
          {
            "text": "The grammar can loosen in a later release and never tighten.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "1384c19f37b3"
            }
          }
        ],
        "defense": "One grammar keeps one validator, one test table and one message for the six names, `EventName` and `DataSetName`. A four-state scanner over ASCII makes one pass with no allocation, backtracking or recursion, and keeps out the non-ASCII letters and digits that `Char.isLetter()` or a regular expression's classes would admit; checking the length first makes any oversized input cost one comparison. The bound is a parameter because `DataSetName` needs a longer one, and the phrase is built from it, so the phrase is constant for each bound.",
        "steps": [
          {
            "id": "s1.a",
            "what": "Add `NameSyntax`, an internal object holding `NAME_MAX_LENGTH`, `isValid` (the length first, then the scan), `expected`, `requireValid` and the inline `parse`, with KDoc on every member.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt"
            ],
            "check": "`NameSyntaxDeterministicTest` in `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#63-the-grammar"
          }
        ],
        "tests": [
          "deterministic — `NameSyntaxDeterministicTest` (new): the grammar's tables through the internal validator, at the bound of 64 and at 67 and 1"
        ],
        "risks": [
          "A loosening reaches every name, `EventName` and `DataSetName` at once: the validator, the deterministic table, the phrase and the six KDocs change in one release, and older stored names still parse; a tightening is never made",
          "The phrase is part of every constructor and failure message, so a change of its wording is a visible change, made deliberately with the test that pins it",
          "`DataSetName` must pass one bound to both its constructor and its `parse`, at least 67 so that `kv.` fits before a 64-character `PluginId`"
        ],
        "source": "plan.md §6.3, §9",
        "link": "plan.md#63-the-grammar"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`NameSyntax`, an internal object in `com.spartanlabs.bottools.id`, checks a name as one or more segments joined by `.`, each `[a-z][a-z0-9]*(_[a-z0-9]+)*`.",
            "state": "as-planned"
          },
          {
            "text": "`NAME_MAX_LENGTH` is 64, and the length checked is the whole text's, the dots counted.",
            "state": "as-planned"
          },
          {
            "text": "`isValid` compares the length with the bound before it scans the text, so an oversized input costs one comparison.",
            "state": "as-planned"
          },
          {
            "text": "The scan is a four-state machine over ASCII lowercase letters, digits, `_` and `.`, with no regular expression and no `Char.isLetter()` or `Char.isDigit()`.",
            "state": "as-planned"
          },
          {
            "text": "`isValid`, `expected`, `requireValid` and the inline `parse` each take the bound as `maxLength`, and the phrase is built from it, so it is constant for each bound.",
            "state": "as-planned"
          },
          {
            "text": "The object's KDoc states that the grammar may loosen in a later release and never tighten.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "parse",
      "group": "Code",
      "name": "Two ways in: the constructor and `parse`",
      "system": "ids-and-names",
      "where": "`bottools-core`: `com.spartanlabs.bottools.id`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing turns stored or typed text into a name without throwing. A value class's check runs only through its constructor, so text that reaches the class by Java, reflection, a mock or a serialization plugin skips it, and the parse failure that exists has no parser yet.",
        "evidence": [
          "`../research/settings-and-names.md:134` — the `init` check runs on the generated constructor path only",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt:17` — the failure of text that does not parse, which no parser returns yet"
        ],
        "source": "../research/settings-and-names.md F4",
        "link": "../research/settings-and-names.md#f4-names-value-classes-over-validated-text"
      },
      "options": [
        {
          "id": "constructor-and-parse",
          "name": "A public constructor for literals that throws `IllegalArgumentException`, and `parse(text): Result<…>` on the companion, the only way in for stored or typed data, failing with `ValueFormatException`",
          "verdict": "accepted",
          "why": "Every storage adapter and the importer build names through `parse`, so data never relies on a check a caller can bypass.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-ids-and-names"
        },
        {
          "id": "private-constructor-with-of",
          "name": "A private constructor with a throwing `of`",
          "verdict": "declined",
          "why": "It adds no safety, since both throw, and it differs from the ids' `GuildId(123)` shape.",
          "source": "../research/settings-and-names.md §6",
          "link": "../research/settings-and-names.md#6-recommendation-for-this-repository"
        },
        {
          "id": "trim-or-fold-in-parse",
          "name": "`parse` that trims or folds case",
          "verdict": "declined",
          "why": "Folding maps two inputs to one value and makes a typo write a different row than the one read; code that takes a person's text trims and lower-cases it before `parse`.",
          "source": "../research/settings-and-names.md F4",
          "link": "../research/settings-and-names.md#f4-names-value-classes-over-validated-text"
        },
        {
          "id": "java-friendly-factories",
          "name": "`@JvmStatic`, `@JvmName` or overloads for Java callers",
          "verdict": "declined",
          "why": "A function that takes or returns a value class, or returns a `Result`, has a mangled JVM name all the same, and BotTools is a Kotlin library whose one Java neighbour is JDA.",
          "source": "plan.md §4",
          "link": "plan.md#no-java-friendly-factories"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The constructor serves literals in code and throws `IllegalArgumentException` for text outside the grammar.",
            "ref": "plan.md#64-the-constructor-and-parse",
            "excerpt": {
              "ref": "plan.md#64-the-constructor-and-parse",
              "heading": "6.4 The constructor and `parse`",
              "paragraph": "Stages s2 and s3. The two ways in differ in who calls them and what a failure means:",
              "hash": "588b3bb89cb2"
            }
          },
          {
            "text": "`parse(text): Result<X>` on the companion is the only way in for stored or typed data, and never throws.",
            "ref": "plan.md#64-the-constructor-and-parse",
            "excerpt": {
              "ref": "plan.md#64-the-constructor-and-parse",
              "heading": "6.4 The constructor and `parse`",
              "paragraph": "Stages s2 and s3. The two ways in differ in who calls them and what a failure means:",
              "hash": "588b3bb89cb2"
            }
          },
          {
            "text": "A failed `parse` holds a `ValueFormatException` whose `expected` is the grammar's constant phrase, the one the constructor's message carries.",
            "ref": "plan.md#64-the-constructor-and-parse",
            "excerpt": {
              "ref": "plan.md#64-the-constructor-and-parse",
              "heading": "6.4 The constructor and `parse`",
              "paragraph": "Stages s2 and s3. The two ways in differ in who calls them and what a failure means:",
              "hash": "588b3bb89cb2"
            }
          },
          {
            "text": "No message and no failure holds the input text.",
            "ref": "plan.md#64-the-constructor-and-parse",
            "excerpt": {
              "ref": "plan.md#64-the-constructor-and-parse",
              "heading": "6.4 The constructor and `parse`",
              "paragraph": "Stages s2 and s3. The two ways in differ in who calls them and what a failure means:",
              "hash": "588b3bb89cb2"
            }
          },
          {
            "text": "`parse` neither trims nor folds case.",
            "ref": "plan.md#no-trimming-case-folding-or-normalisation",
            "excerpt": {
              "ref": "plan.md#no-trimming-case-folding-or-normalisation",
              "heading": "No trimming, case folding or normalisation",
              "paragraph": "`parse` and the constructor take the text as it is: folding in `parse` would map two inputs to one value and make a typo write a different row from the one read (`settings-and-names.md` F4). How text a person typed (an administrator naming a setting key, say) is tidied before it reaches `parse` is the choice of the module that reads it, not of the names.",
              "hash": "2bb591c11cda"
            }
          }
        ],
        "defense": "A literal in code that breaks the grammar is a defect of the code, so the constructor throws; text that arrives as data is an expected failure, so `parse` returns it as a value and never throws. Data always enters through `parse`, because a value class's check runs only through its constructor, which reflection, a mock or generated code can skip. Neither way in puts the input in a message, so a caller may log a failure whole, and neither trims or folds case, so two inputs never map to one stored row.",
        "steps": [
          {
            "id": "s3.a",
            "what": "Give each name's companion `parse(text): Result<X>`, one line through the validator's inline `parse` and the name's own constructor.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SubscriptionKind.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/GameId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/AccountKind.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/PluginId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/JobId.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SettingKey.kt"
            ],
            "check": "`NameConstructorTest` and `NameParseTest` in `./gradlew :bottools-core:componentTest`",
            "link": "plan.md#64-the-constructor-and-parse"
          }
        ],
        "tests": [
          "component — `NameConstructorTest` (new): a valid literal is kept; text outside the grammar throws with the constant message and none of the input; the constructor neither trims nor folds case",
          "component — `NameParseTest` (new): `parse` succeeds for the grammar's text and gives back the name from its `toString()`, fails with one `expected` phrase across the six, neither trims nor folds case, never throws for hostile input, and holds no input in its failure"
        ],
        "risks": [
          "A value class's check is bypassed by reflection, a mock, a serialization plugin or generated code: data enters through `parse` by contract, which the KDoc states and the storage units' contract suite holds the adapters to; no test asserts the bypass",
          "A derived name such as `<game>.matches` can pass 64 characters though both parts are valid, so it is built through `parse` and its `Result` handled",
          "A Java caller meets mangled names for `parse`, and the `NullPointerException` of the compiler's parameter check for `null`; Java is not a target"
        ],
        "source": "plan.md §5.5, §6.4",
        "link": "plan.md#64-the-constructor-and-parse"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Each constructor runs the internal validator and throws `IllegalArgumentException` for text outside the grammar, its message the constant `The name is not valid: expected` followed by the grammar's phrase.",
            "state": "as-planned"
          },
          {
            "text": "`parse(text): Result<X>` on each companion returns a success or a failure and never throws, `NameParseTest` holding it to hostile input.",
            "state": "as-planned"
          },
          {
            "text": "A failed `parse` holds a stackless `ValueFormatException` whose `expected` is the phrase for the 64-character bound, the one the constructor's message carries.",
            "state": "as-planned"
          },
          {
            "text": "The phrase is built from the bound alone, and `NameConstructorTest` and `NameParseTest` find no distinctive input in either message.",
            "state": "as-planned"
          },
          {
            "text": "`parse` neither trims nor folds case: padded text and `Dota2` fail, as `NameParseTest` checks.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "grammar-tests",
      "group": "Tests",
      "name": "The grammar's tests",
      "system": "ids-and-names",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "No test pins which text a name accepts or how an id prints. Core's tests cover the markers, the failure base and the `Result` helpers, and none names an id or a name.",
        "evidence": [
          "`../architecture.md:423` — one internal validator serves every name type, so there is one test and one message",
          "`../research/README.md:609` — one grammar keeps one validator, one round-trip test and one message"
        ],
        "source": "../architecture.md §7.3",
        "link": "../architecture.md#73-ids-and-names"
      },
      "options": [
        {
          "id": "one-grammar-test",
          "name": "One test of the shared grammar and its one message, through the internal validator every name type uses, with the round trip of `parse` over a name's text",
          "verdict": "accepted",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-ids-and-names"
        },
        {
          "id": "per-type-test-classes",
          "name": "A test class per type, for each of the eleven",
          "verdict": "declined",
          "why": "Eleven classes would repeat the same assertions eleven times and let one drift from another; two shared tables name every type once, and every test iterates them.",
          "source": "plan.md §8",
          "link": "plan.md#8-the-tests"
        },
        {
          "id": "cross-module-parse-test",
          "name": "A test that calls `parse` from another module",
          "verdict": "declined",
          "why": "The measured compiler hazard, KT-92303, concerns `suspend inline` functions that return `Result`, and `parse` is neither; the failure foundations' cross-module guard stays the one that runs on a Kotlin move.",
          "source": "plan.md §8.4",
          "link": "plan.md#84-integration-set"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The deterministic set pins the grammar through the internal validator: the 64-character bound with the dots counted, empty text and empty segments, leading digits, underscores, upper case, other ASCII and non-ASCII look-alikes.",
            "ref": "plan.md#82-deterministic-set",
            "excerpt": {
              "ref": "plan.md#82-deterministic-set",
              "heading": "8.2 Deterministic set",
              "paragraph": "Package root `com.spartanlabs.testing.deterministic.bottools.id`. Each case is a run of `assertEquals` pairs, a literal input and its literal output, as the existing deterministic tests are written.",
              "hash": "774b0ed0ef7c"
            }
          },
          {
            "text": "The deterministic set pins the one phrase, constant for each bound, and the two messages built on it.",
            "ref": "plan.md#82-deterministic-set",
            "excerpt": {
              "ref": "plan.md#82-deterministic-set",
              "heading": "8.2 Deterministic set",
              "paragraph": "Package root `com.spartanlabs.testing.deterministic.bottools.id`. Each case is a run of `assertEquals` pairs, a literal input and its literal output, as the existing deterministic tests are written.",
              "hash": "774b0ed0ef7c"
            }
          },
          {
            "text": "The deterministic set pins that the names' order is the UTF-8 byte order.",
            "ref": "plan.md#82-deterministic-set",
            "excerpt": {
              "ref": "plan.md#82-deterministic-set",
              "heading": "8.2 Deterministic set",
              "paragraph": "Package root `com.spartanlabs.testing.deterministic.bottools.id`. Each case is a run of `assertEquals` pairs, a literal input and its literal output, as the existing deterministic tests are written.",
              "hash": "774b0ed0ef7c"
            }
          },
          {
            "text": "The component set checks, for each of the six names, that `parse` of a name's text gives back the same name.",
            "ref": "plan.md#81-component-set",
            "excerpt": {
              "ref": "plan.md#81-component-set",
              "heading": "8.1 Component set",
              "paragraph": "Package root `com.spartanlabs.testing.component.bottools.id`, under `component/bottools/id/`.",
              "hash": "84138df64e81"
            }
          },
          {
            "text": "The nonfunctional set holds `parse` to oversized and hostile input, from many threads, with no failure carrying the input.",
            "ref": "plan.md#85-nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#85-nonfunctional-set",
              "heading": "8.5 Nonfunctional set",
              "paragraph": "Package `com.spartanlabs.testing.nonfunctional.bottools.id`, under `nonfunctional/bottools/id/`.",
              "hash": "bb9220985f6d"
            }
          }
        ],
        "defense": "The tables are the grammar's specification, so they are pinned where the grammar lives, through the internal validator, and the shared tables `IdKind` and `NameKind` make every test name each of the eleven types once rather than repeat its assertions eleven times. The robustness of the way in for data is pinned apart, in the nonfunctional set, which compares two figures measured in the same rounds and never a time against a fixed limit.",
        "steps": [
          {
            "id": "s1.b",
            "what": "Add `NameSyntaxDeterministicTest`, the grammar's tables through the internal validator.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-deterministic-set"
          },
          {
            "id": "s3.d",
            "what": "Add `NamesDeterministicTest`, the order, parse and constructor-message tables through `NameKind`.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-deterministic-set"
          },
          {
            "id": "s4.a",
            "what": "Add `NamesNonFunctionalTest`: oversized, hostile and concurrent inputs, and the cost of an oversized input against one just past the bound.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#85-nonfunctional-set"
          }
        ],
        "tests": [
          "deterministic — `NameSyntaxDeterministicTest` (new): valid names, the 64-character bound with the dots counted, the bound as a parameter, empty text and empty segments, leading digits and underscores, underscores, upper case, other ASCII and non-ASCII look-alikes; the phrase constant for each bound, `requireValid` and `parse`",
          "deterministic — `NamesDeterministicTest` (new): for each name, sorting by `compareTo` equals the unsigned UTF-8 byte order; the parse table and the constructor's literal message",
          "component — `NameParseTest` (new): for each of the six names, `parse` of a name's `toString()` gives back the same name",
          "nonfunctional — `NamesNonFunctionalTest` (new): million-character and non-ASCII inputs fail cleanly, no failure carries a sentinel, eight threads agree with one, and an oversized input costs at most 20 times one just past the bound"
        ],
        "risks": [
          "The cost comparison could flake on a loaded machine: its bound of 20 sits about three orders of magnitude below the ratio a scan would give, and it is not moved to make a run pass",
          "A test class in the wrong package runs in no set's task and fails nothing: each set's task is run and its result files are checked for every new class"
        ],
        "source": "plan.md §8",
        "link": "plan.md#82-deterministic-set"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`NameSyntaxDeterministicTest` pins the grammar through the internal validator in 12 tests: the 64-character bound with the dots counted, the bound as a parameter, empty text and empty segments, a leading digit or underscore, upper case, other ASCII and non-ASCII look-alikes.",
            "state": "as-planned"
          },
          {
            "text": "The same class pins the phrase as constant for each bound, and `NamesDeterministicTest` pins the constructor's message and the failed `parse`'s message built on it for each of the six names.",
            "state": "as-planned"
          },
          {
            "text": "`NamesDeterministicTest` sorts a literal list of texts by each name's order and finds the unsigned UTF-8 byte order.",
            "state": "as-planned"
          },
          {
            "text": "`NameParseTest`, in the component set, reads each name's `toString()` back through `parse` to the same name, for each of the six names.",
            "state": "as-planned"
          },
          {
            "text": "`NamesNonFunctionalTest` holds the six names' `parse` to inputs of a million characters, which fail with a short message, finds no failure or exception showing its input, gets the single-thread results from eight threads, and keeps an oversized input within 20 times the cost of one just past the bound, in 4 tests.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The shared test table `NameKind` overrides `toString()` to return its `typeName`, which plan §8's shared support does not give it.",
            "why": "The assertion messages of the tests that iterate `NameKind.ALL` then name the type a failing row belongs to; the constructor parameters and `ALL` are as the plan gives them.",
            "when": "recorded at stage s6, Verification"
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "ids-and-names",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README and the changelog describe `bottools-core` as the stability markers and the failure model. Neither names an id or a stored name.",
        "evidence": [
          "`README.md:20` — today `bottools-core` holds the three stability markers and the failure model",
          "`CHANGELOG.md:37` — the unreleased additions end with the failure model"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "readme-changelog-updated",
          "name": "`README.md` and `CHANGELOG.md` updated for the ids and the names",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's sentence on what `bottools-core` holds today names the five ids and the six names.",
            "ref": "plan.md#65-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#65-readme-changelog-and-contributing",
              "heading": "6.5 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "Stage s5; R-135 requires the README and CHANGELOG to move with the change.",
              "hash": "867da58fda62"
            }
          },
          {
            "text": "The changelog gains one bullet under Added in `[Unreleased]` for the ids, the names and their grammar.",
            "ref": "plan.md#65-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#65-readme-changelog-and-contributing",
              "heading": "6.5 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "Stage s5; R-135 requires the README and CHANGELOG to move with the change.",
              "hash": "867da58fda62"
            }
          },
          {
            "text": "The `bottools-core` row of the module table in `CONTRIBUTING.md` adds the snowflake ids and the validated names.",
            "ref": "plan.md#65-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#65-readme-changelog-and-contributing",
              "heading": "6.5 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "Stage s5; R-135 requires the README and CHANGELOG to move with the change.",
              "hash": "867da58fda62"
            }
          }
        ],
        "defense": "The README, the changelog and the module table of CONTRIBUTING say what `bottools-core` holds, so each moves with the change. No coding rule is added: the build enforces nothing new, and the rule that data enters through `parse` is in the names' KDoc.",
        "steps": [
          {
            "id": "s5.a",
            "what": "Add the five ids and the six names to the README's sentence on what `bottools-core` holds today.",
            "files": [
              "README.md"
            ],
            "link": "plan.md#65-readme-changelog-and-contributing"
          },
          {
            "id": "s5.b",
            "what": "Add one bullet under Added in the changelog's `[Unreleased]` for the ids, the names and their grammar.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#65-readme-changelog-and-contributing"
          },
          {
            "id": "s5.c",
            "what": "Add the snowflake ids and the validated names to the `bottools-core` row of CONTRIBUTING's module table.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#65-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §6.5",
        "link": "plan.md#65-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The README's sentence on what `bottools-core` holds now names the five snowflake ids and the six validated names.",
            "state": "as-planned"
          },
          {
            "text": "`CHANGELOG.md` gains one bullet under Added in `[Unreleased]` for the ids, the names and their grammar, which can loosen in a later release and never tighten.",
            "state": "as-planned"
          },
          {
            "text": "The `bottools-core` row of the module table in `CONTRIBUTING.md` adds the snowflake ids and the validated names to its contents.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "ids-and-names",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The ABI dump holds the markers, the failure base and the `Result` helpers, and every public declaration this unit adds must reach it. Two units that touch the dump land one after the other, the later one regenerating it.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — the dump as it stands",
          "`../architecture.md:1071` — two units that touch the dump land one after the other"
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
            "text": "`bottools-core/api/bottools-core.api` is regenerated by `apiDump` and reviewed, never edited by hand.",
            "ref": "plan.md#66-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#66-the-abi-dump-and-the-version",
              "heading": "6.6 The ABI dump and the version",
              "paragraph": "Stages s2 and s3, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the diff is reviewed and never edited by hand. The reviewed output, not this prediction, is the record.",
              "hash": "5c02deb4f939"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#66-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#66-the-abi-dump-and-the-version",
              "heading": "6.6 The ABI dump and the version",
              "paragraph": "Stages s2 and s3, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the diff is reviewed and never edited by hand. The reviewed output, not this prediction, is the record.",
              "hash": "5c02deb4f939"
            }
          },
          {
            "text": "The package and the eleven class names are fixed for good, since the JVM name of every function that takes one of the types embeds them.",
            "ref": "plan.md#9-risks-and-edge-cases",
            "excerpt": {
              "ref": "plan.md#9-risks-and-edge-cases",
              "heading": "9. Risks and edge cases",
              "paragraph": "Names fixed for good. The package `com.spartanlabs.bottools.id` and the eleven class names are part of the binary contract from the first release: the JVM name of every method of the storage ports that takes an id embeds a hash of the id's qualified name, and the dump records it. A move or a rename changes every such method. The stored forms (`value` of an id, the text of a name) and the grammar are read by later versions and by operators. · The grammar can only loosen. A loosening reaches every name, `EventName` and `DataSetName` together, since all call one validator; it needs the …",
              "hash": "f34208f8e137"
            }
          }
        ],
        "defense": "`apiCheck` runs in `check`, so the dump lands with the code that changes it, regenerated by the validator and reviewed rather than predicted; the review holds the additions to the eleven classes and the six companions, every one final, with no line for the internal validator. Nothing is published, so the version stays `1.0.0-SNAPSHOT`. The package and class names are fixed now because the JVM name of every function that takes one of the types embeds them.",
        "steps": [
          {
            "id": "s2.f",
            "what": "Regenerate the dump after the five ids, and review that their five final classes are its only additions.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/`",
            "link": "plan.md#66-the-abi-dump-and-the-version"
          },
          {
            "id": "s3.f",
            "what": "Regenerate the dump after the six names, and review that their six final classes and companions, `parse` under its mangled name, are its only additions and that no line names `NameSyntax`.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/`",
            "link": "plan.md#66-the-abi-dump-and-the-version"
          }
        ],
        "tests": [],
        "risks": [
          "A later move or rename of the package or of one of the eleven classes changes the JVM name of every function that takes it",
          "The text codecs, the logging events and the keyed stores also change the dump: they land after this unit and regenerate it after it"
        ],
        "source": "plan.md §6.6, §9",
        "link": "plan.md#66-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`bottools-core/api/bottools-core.api` gains the eleven final classes of `com.spartanlabs.bottools.id` and the six names' `Companion` classes with `parse`, nothing for the internal validator, and bottools-core's check is green with it.",
            "state": "as-planned"
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`, as `BotToolsBuild.VERSION` holds it.",
            "state": "as-planned"
          },
          {
            "text": "The package and the eleven class names are the ones the plan fixed: `com.spartanlabs.bottools.id`, the five ids and the six names.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "name-constants",
      "group": "Left for later",
      "name": "Each name's constants",
      "system": "ids-and-names",
      "where": "the module that owns each name",
      "gap": {
        "kind": "missing",
        "summary": "No name has a constant, and core ships none. A constant for a name another module owns lives in that module, with a test there that touches each one, because an invalid literal fails at class initialisation.",
        "evidence": [
          "`../architecture.md:149` — no constant for a name another module owns",
          "`../research/settings-and-names.md:181` — an invalid literal throws in a static initialiser"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "with-the-owning-module",
          "name": "Left to the module that owns each name, as an extension property on the name's companion (`GameId.Companion.Dota2`)",
          "verdict": "accepted",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-ids-and-names"
        },
        {
          "id": "constants-in-core",
          "name": "Constants in core for names other modules own",
          "verdict": "declined",
          "why": "Core would have to learn every game, plugin and job.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "object-or-top-level-vals",
          "name": "A public `object`, or top-level `val`s, in the owning module",
          "verdict": "declined",
          "why": "Equally sound, but an extension on the companion reads as `GameId.Dota2` at the call site and shows beside the type's own members in completion.",
          "source": "../research/settings-and-names.md F5",
          "link": "../research/settings-and-names.md#f5-how-a-name-owned-by-a-later-module-gets-its-constant"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Core defines no constant for a name: the module that owns the values defines each as an extension property with a getter on the name's companion, and tests it there.",
            "ref": "plan.md#no-constants-for-names-other-modules-own",
            "excerpt": {
              "ref": "plan.md#no-constants-for-names-other-modules-own",
              "heading": "No constants for names other modules own",
              "paragraph": "Core defines no `GameId`, `AccountKind`, `PluginId`, `JobId`, `SubscriptionKind` or `SettingKey` constant. The module that gives a value its meaning defines it as an extension property on the name's companion and tests it (architecture §7.3); core cannot name another module's games, kinds or settings. Core's own tests use literals through the constructor.",
              "hash": "67c971ae6215"
            }
          }
        ],
        "defense": "Core cannot name another module's games, kinds or settings, so each owning module defines its constants as extension properties on the name's companion, with a getter as Kotlin requires of an extension property, and tests each one there. Core's own tests use literals through the constructor.",
        "steps": [],
        "tests": [],
        "risks": [
          "A constant outside the grammar fails only when it is read, so an owning module that tests none of its constants can ship one that throws"
        ],
        "source": "plan.md §4",
        "link": "plan.md#no-constants-for-names-other-modules-own"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Core defines no constant: each of the six companions holds `parse` alone, its KDoc shows the owner's extension property with a getter, and the constants stay with the modules that own the values.",
            "state": "as-planned",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Each with its owner:",
              "hash": "e5fdf0f96754"
            }
          }
        ]
      }
    },
    {
      "id": "id-codecs",
      "group": "Left for later",
      "name": "The id codecs",
      "system": "ids-and-names",
      "where": "`bottools-core`: `com.spartanlabs.bottools.text`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing reads an id from text. The codecs that read an id's unsigned decimal form or its mention, and reject `0`, need the ids and belong to the text parsing vocabulary.",
        "evidence": [
          "`../architecture.md:1062` — the text parsing vocabulary holds every codec of `TextCodecs` and depends on this unit",
          "`../research/settings-and-names.md:298` — the id codecs read unsigned decimal or the matching mention, and reject `0`"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "with-text-codecs",
          "name": "Left to the text parsing vocabulary (unit 4), which depends on this unit",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Reading an id from text, its mention form and the refusal of `0` in text are left to the text parsing vocabulary (#67), which builds on the id's constructor and `value`.",
            "ref": "plan.md#no-id-codecs",
            "excerpt": {
              "ref": "plan.md#no-id-codecs",
              "heading": "No id codecs",
              "paragraph": "Text to id and id to stored text, the mention form, the rejection of `0` in text and the range of an accepted decimal are the text codecs' work (`text-codecs`, #67). The ids carry no companion, no `parse` and no `fromString`.",
              "hash": "996ac28adda0"
            }
          }
        ],
        "defense": "Reading an id from text, its mention form and the refusal of `0` in text are the text codecs' work (#67), which build on the constructor and `value`. The ids carry no companion and no `parse`, so nothing here competes with a codec.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4, §11",
        "link": "plan.md#no-id-codecs"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No id codec was built: the five ids have no companion and no `parse`, and nothing in `bottools-core` reads an id from text or a mention. The codecs stay with #67, on the constructor and `value`.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "The units of this phase that this change meets (architecture §13.1):",
              "hash": "d5846c2df164"
            }
          }
        ]
      }
    },
    {
      "id": "event-name",
      "group": "Left for later",
      "name": "`EventName`",
      "system": "ids-and-names",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`",
      "gap": {
        "kind": "missing",
        "summary": "The logging events' name type shares the names' grammar but is not part of this unit. `EventName` lands with the logging events, which depend on this unit.",
        "evidence": [
          "`../architecture.md:422` — one grammar, shared with `EventName`",
          "`../architecture.md:1063` — the logging events hold `EventName` and depend on this unit"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "with-logging-events",
          "name": "Left to the named logging events (unit 5), on the grammar this unit adds",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "`EventName` is left to the named logging events (#68), which check it with this unit's validator at the names' bound of 64.",
            "ref": "plan.md#no-eventname",
            "excerpt": {
              "ref": "plan.md#no-eventname",
              "heading": "No `EventName`",
              "paragraph": "`EventName` is `logging-events`' (#68). This unit provides the validator it calls and the phrase it carries, and defines no `EventName`, no `EventCatalogue` and no event.",
              "hash": "38cf5aae947b"
            }
          }
        ],
        "defense": "`EventName` belongs to the named logging events (#68), which call this unit's validator at the names' bound of 64 and so carry the names' phrase. This unit defines no `EventName`, no catalogue and no event.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4, §11",
        "link": "plan.md#no-eventname"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No `EventName`, catalogue or event was built: `NameSyntax` is in place for it, with the 64-character bound, `requireValid` and `parse`. The type stays with #68.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "The units of this phase that this change meets (architecture §13.1):",
              "hash": "d5846c2df164"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains, at Stable Core, the package `com.spartanlabs.bottools.id`: the five snowflake ids, value classes over a `Long` that is never `0`, printed unsigned, and the six names, value classes over text in one grammar, each `Comparable` and with a public companion that holds `parse`; the grammar's validator is internal. The ABI dump gains the eleven classes and the six companions, 202 lines, and loses none. No other module, build file or dependency changes, nothing is published and the version stays at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the ids and the names reach consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "ids-and-names",
        "effect": "additive",
        "summary": "Its public API gains the package `id`, with the five ids and the six names at Stable Core; its ABI dump gains the eleven classes and the six companions, with `parse` and the names' `compareTo` under mangled JVM names, and no line for the validator. It asks no new dependency of a consumer.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "system": "ids-and-names",
        "effect": "additive",
        "summary": "The umbrella's sources and javadoc jars, which re-export core, gain the `id` package, and the aggregated reference on the project site gains its page at the next deployment.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The CI workflows",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The build job runs the new tests of every set, the dump check and Dokka in `bottools-core`; the nonfunctional class, with its million-character inputs, its eight threads and its cost comparison, runs on every `check`. The Dokka job renders the `id` package page, and the build-logic job is unchanged.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The later units of the phase (#67 to #72)",
        "kind": "system",
        "system": "ids-and-names",
        "effect": "additive",
        "summary": "The text codecs build the id codecs on the constructor and `value`; the logging events build `EventName` on the validator at 64; the keyed stores take the ids and the names in their ports, whose JVM names embed this package, and check `DataSetName` with the validator at a bound of its own; the settings, the subscriptions and the configuration hold the keys, the kinds and the ids.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The modules that meet JDA, store the types or own a name's values (#5, #6, #7, #10, #11, #13, #15)",
        "kind": "system",
        "system": "ids-and-names",
        "effect": "additive",
        "summary": "They convert an id with one call each way and decide first what JDA's `0` means, store an id through `value` and a name as its text, read back through `parse`, and define their own constants on the names' companions.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Code that builds an id or a name",
        "need": "required",
        "system": "ids-and-names",
        "summary": "Build a name from stored or typed text through `parse`, never the constructor, and handle its `Result`; build an id only from a `Long` known not to be `0`, mapping JDA's or a stored `0` to the absence it stands for first; define an owner constant as an extension property with a getter on the name's companion, with a test that reads it.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The logging events and the keyed stores (#68, #69)",
        "need": "required",
        "system": "ids-and-names",
        "summary": "Check `EventName` with the internal validator at the bound of 64, and `DataSetName` at a bound of its own of at least 67, passing one bound to both its constructor and its `parse`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Consumers of `bottools-core`",
        "need": "none",
        "system": "ids-and-names",
        "summary": "Nothing to change: the additions are new API and ask no new dependency.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`GuildId`, `UserId`, `ChannelId`, `RoleId`, `MessageId`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "ids-and-names",
        "summary": "Final value classes over `Long` in `com.spartanlabs.bottools.id`: the constructor throws `IllegalArgumentException` for `0` and accepts every other `Long`, `toString()` prints the unsigned decimal, and there is no companion, no `parse` and no order.",
        "link": "plan.md#61-the-five-ids"
      },
      {
        "surface": "`SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId`, `SettingKey`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "ids-and-names",
        "summary": "Final value classes over validated text, `Comparable` by the text, with the text as `toString()`; the constructor throws `IllegalArgumentException` for text outside the grammar, its message holding the grammar's phrase and never the text.",
        "link": "plan.md#62-the-six-names"
      },
      {
        "surface": "`parse` on the six names' companions",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "ids-and-names",
        "summary": "`X.parse(text): Result<X>` on a public companion, under a mangled JVM name: it never throws, never trims or folds case, and fails with a `ValueFormatException` holding the grammar's phrase. An owning module adds its constants to the companion as extension properties.",
        "link": "plan.md#64-the-constructor-and-parse"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "d2ad610",
        "merge": "3a97b4a",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 25,
            "classes": 6,
            "members": 7
          },
          "after": {
            "lines": 227,
            "classes": 23,
            "members": 158
          },
          "classes": {
            "added": [
              "AccountKind",
              "AccountKind$Companion",
              "ChannelId",
              "GameId",
              "GameId$Companion",
              "GuildId",
              "JobId",
              "JobId$Companion",
              "MessageId",
              "PluginId",
              "PluginId$Companion",
              "RoleId",
              "SettingKey",
              "SettingKey$Companion",
              "SubscriptionKind",
              "SubscriptionKind$Companion",
              "UserId"
            ],
            "removed": []
          },
          "members": {
            "added": 151,
            "removed": []
          },
          "addedKinds": {
            "final": 11,
            "nested": 6
          },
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
    },
    "changes": []
  },
  "tests": {
    "updated": "2026-12-22T17:01:07Z",
    "added": [
      {
        "class": "NameSyntaxDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt",
        "tests": 12,
        "stage": "s1",
        "rows": [
          "grammar",
          "grammar-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "IdsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/IdsTest.kt",
        "tests": 6,
        "stage": "s2",
        "rows": [
          "ids"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "IdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/IdsDeterministicTest.kt",
        "tests": 3,
        "stage": "s2",
        "rows": [
          "ids"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "IdsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/IdsGatingTest.kt",
        "tests": 1,
        "stage": "s2",
        "rows": [
          "ids"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "IdsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/id/IdsJdaIntegrationTest.kt",
        "tests": 1,
        "stage": "s2",
        "rows": [
          "ids"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "NameConstructorTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
        "tests": 5,
        "stage": "s3",
        "rows": [
          "names",
          "parse"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "NameParseTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
        "tests": 7,
        "stage": "s3",
        "rows": [
          "parse",
          "grammar-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "NameComparisonTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
        "tests": 5,
        "stage": "s3",
        "rows": [
          "names"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "NameConstantTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstantTest.kt",
        "tests": 1,
        "stage": "s3",
        "rows": [
          "names"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "NamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
        "tests": 3,
        "stage": "s3",
        "rows": [
          "grammar-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "NamesGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
        "tests": 1,
        "stage": "s3",
        "rows": [
          "names",
          "parse"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      },
      {
        "class": "NamesNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
        "tests": 4,
        "stage": "s4",
        "rows": [
          "grammar-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-22T17:01:07Z"
        }
      }
    ],
    "amended": [],
    "relevant": [],
    "other": {
      "byModule": {
        "bottools-data-sqlite": {
          "integration": 1
        },
        "bottools-stats": {
          "integration": 1
        },
        "build-logic": {
          "gating": 3,
          "component": 15,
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
    "asOf": "2026-12-22",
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
  "followUps": [],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "64": "../64-failure-foundations/dashboard.html",
    "65": "../65-test-fixtures-packaging/dashboard.html",
    "67": "../67-text-codecs/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "ids-and-names": "../../../../dashboards/ids-and-names/index.html"
    }
  }
}
);
