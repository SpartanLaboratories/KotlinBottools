/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 112,
  "slug": "112-command-classes",
  "folder": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes",
  "kind": "issue",
  "title": "Open command classes",
  "issueTitle": "Phase 3 · 3 — The open command classes: groups, leaves and the one-function command",
  "function": "A command cannot be written as a class yet: `bottools-core` has the builder alone. The old `Command` base reads open members before its subclass exists, and keeps the running call in its own fields. This run adds the class style of the command model: `GroupCommand`, `LeafCommand` and `GuildLeafCommand` under one root, `Command`, and `FunctionCommand` for a command made from one function. A subclass states its options, children, parts and settings by calls while it is constructed, and overrides one `suspend` handler that is given the context. The classes write the same description as the builder and are checked at the same freeze, and one table of tests writes each feature both ways. Unit 3 of #5, the command model, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-29T23:09:42Z",
  "parent": {
    "issue": 5,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-112-command-classes",
  "baseline": {
    "ref": "main",
    "sha": "fc87816b696fefb8ae7cb8feaf86dca01b335a8f",
    "date": "2026-12-29"
  },
  "asBuilt": {
    "sha": "7cabb6e9ac92b7c84a6c7e6854b464b94b353167",
    "merge": "7cabb6e9ac92b7c84a6c7e6854b464b94b353167",
    "pr": 140,
    "date": "2026-12-30",
    "at": "2026-12-30T23:50:48Z",
    "commits": [
      {
        "sha": "71b2466",
        "at": "2026-12-30T20:27:21Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "fc87816",
        "merge": "7cabb6e",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 102,
        "add": 38841,
        "del": 8967,
        "byKind": {
          "code": {
            "files": 9,
            "add": 314,
            "del": 8
          },
          "tests": {
            "files": 14,
            "add": 1403,
            "del": 14
          },
          "dump": {
            "files": 1,
            "add": 30,
            "del": 0
          },
          "build": {
            "files": 3,
            "add": 18,
            "del": 4
          },
          "documents": {
            "files": 40,
            "add": 5775,
            "del": 15
          },
          "boards": {
            "files": 35,
            "add": 31301,
            "del": 8926
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 72,
          "add": 37044,
          "del": 8926,
          "kinds": {
            "documents": 5743,
            "boards": 40227
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 55,
              "add": 36552,
              "del": 8544,
              "kinds": {
                "documents": 5743,
                "boards": 39353
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 52,
                  "add": 35871,
                  "del": 8415,
                  "kinds": {
                    "documents": 5743,
                    "boards": 38543
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/",
                      "files": 49,
                      "add": 35424,
                      "del": 8403,
                      "kinds": {
                        "documents": 5743,
                        "boards": 38084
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
              "add": 492,
              "del": 382,
              "kinds": {
                "boards": 874
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/command-model/",
                  "files": 4,
                  "add": 314,
                  "del": 220,
                  "kinds": {
                    "boards": 534
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/settings/",
                  "files": 4,
                  "add": 38,
                  "del": 36,
                  "kinds": {
                    "boards": 74
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/storage/",
                  "files": 4,
                  "add": 32,
                  "del": 30,
                  "kinds": {
                    "boards": 62
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 19,
          "add": 1484,
          "del": 16,
          "kinds": {
            "code": 316,
            "tests": 1145,
            "dump": 30,
            "build": 9
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 17,
              "add": 1447,
              "del": 14,
              "kinds": {
                "code": 316,
                "tests": 1145
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 9,
                  "add": 1138,
                  "del": 7,
                  "kinds": {
                    "tests": 1145
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 9,
                      "add": 1138,
                      "del": 7,
                      "kinds": {
                        "tests": 1145
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 8,
                  "add": 309,
                  "del": 7,
                  "kinds": {
                    "code": 316
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 8,
                      "add": 309,
                      "del": 7,
                      "kinds": {
                        "code": 316
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                }
              ]
            },
            {
              "path": "bottools-core/api/",
              "files": 1,
              "add": 30,
              "del": 0,
              "kinds": {
                "dump": 30
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 6,
          "add": 193,
          "del": 9,
          "kinds": {
            "tests": 189,
            "build": 13
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 5,
              "add": 190,
              "del": 7,
              "kinds": {
                "tests": 189,
                "build": 8
              },
              "system": "build-and-ci-skeleton",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 4,
                  "add": 182,
                  "del": 7,
                  "kinds": {
                    "tests": 189
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 4,
                      "add": 182,
                      "del": 7,
                      "kinds": {
                        "tests": 189
                      },
                      "system": "build-and-ci-skeleton"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 1,
                  "add": 8,
                  "del": 0,
                  "kinds": {
                    "build": 8
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 1,
                      "add": 8,
                      "del": 0,
                      "kinds": {
                        "build": 8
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
          "files": 1,
          "add": 83,
          "del": 0,
          "kinds": {
            "tests": 83
          },
          "system": null,
          "children": [
            {
              "path": "bottools-data-sqlite/src/",
              "files": 1,
              "add": 83,
              "del": 0,
              "kinds": {
                "tests": 83
              },
              "system": null,
              "children": [
                {
                  "path": "bottools-data-sqlite/src/test/",
                  "files": 1,
                  "add": 83,
                  "del": 0,
                  "kinds": {
                    "tests": 83
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-data-sqlite/src/test/kotlin/",
                      "files": 1,
                      "add": 83,
                      "del": 0,
                      "kinds": {
                        "tests": 83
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
          "add": 5,
          "del": 1,
          "kinds": {
            "code": 6
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "config/detekt/",
              "files": 1,
              "add": 5,
              "del": 1,
              "kinds": {
                "code": 6
              },
              "system": "build-and-ci-skeleton"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/dashboard.html",
          "add": 9406,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/dashboard.html",
          "add": 2645,
          "del": 2353,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/plan.js",
          "add": 2645,
          "del": 2353,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/plan.json",
          "add": 2645,
          "del": 2353,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/plan.js",
          "add": 3677,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/plan.json",
          "add": 3674,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/dashboard.html",
          "add": 1661,
          "del": 447,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/plan.js",
          "add": 1661,
          "del": 447,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/plan.json",
          "add": 1661,
          "del": 447,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/plan.md",
          "add": 1246,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/superseded/plan-2026-12-30.md",
          "add": 1225,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-2/2-DefinitionStylesTest.md",
          "add": 294,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 227,
          "del": 43,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 227,
          "del": 43,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 227,
          "del": 43,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt",
          "add": 269,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/index.html",
          "add": 157,
          "del": 110,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/consequences.md",
          "add": 245,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/final-implementation.md",
          "add": 243,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/content.json",
          "add": 140,
          "del": 97,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-1/1-CommandTest.md",
          "add": 223,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-1/1-GroupCommandTest.md",
          "add": 212,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTest.kt",
          "add": 196,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/GroupCommandTest.kt",
          "add": 187,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-1/1-CommandDefinitionNonFunctionalTest.md",
          "add": 187,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-4/4-DetektPropertyUsedBeforeDeclarationIntegrationTest.md",
          "add": 181,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/src/stage-1/1-LeafCommand.md",
          "add": 166,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-1/1-LeafCommandTest.md",
          "add": 157,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektPropertyUsedBeforeDeclarationIntegrationTest.kt",
          "add": 156,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 149,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 149,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 149,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafCommand.kt",
          "add": 140,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/LeafCommandTest.kt",
          "add": 132,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-3/3-OpenCommandClassesGatingTest.md",
          "add": 119,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt",
          "add": 114,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-2/2-CommandClassesLinkageTest.md",
          "add": 107,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 54,
          "del": 48,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-1/1-FunctionCommandTest.md",
          "add": 101,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-2/2-CommandDefinitionGatingTest.md",
          "add": 97,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/OpenCommandClassesGatingTest.kt",
          "add": 95,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/CommandClassesLinkageTest.kt",
          "add": 83,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/src/stage-1/1-FunctionCommand.md",
          "add": 81,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/FunctionCommandTest.kt",
          "add": 77,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/src/stage-1/1-GroupCommand.md",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/src/stage-1/1-bottools-core.api.md",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/src/stage-1/1-Command.md",
          "add": 67,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 34,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-5/5-DokkaAggregationEndToEndTest.md",
          "add": 62,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/bluf-files/test/stage-1/1-DefinitionSurfaceTest.md",
          "add": 61,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 52,
        "add": 988,
        "del": 139
      }
    }
  },
  "systems": [
    {
      "slug": "command-model",
      "name": "Command model",
      "slot": 1,
      "top": "Command model",
      "status": "built",
      "board": "docs/dashboards/command-model/index.html"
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
    "since": "2026-12-30T23:56:45Z",
    "updated": "2026-12-30T23:56:45Z",
    "detail": "Landed in PR #140.",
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
      "since": "2026-12-30T20:57:49Z"
    },
    "stages": [
      {
        "id": "s1",
        "name": "The command classes",
        "state": "done",
        "rows": [
          "command-bases",
          "stating-a-definition",
          "the-handler",
          "function-command",
          "class-as-a-part",
          "closed-member-set",
          "abi-dump-and-version"
        ],
        "brief": "A command can be written as a class, which is mounted, frozen and refused as any ready-made part is",
        "kind": "work",
        "steps": [
          {
            "id": "root",
            "name": "Command and what the scope's record gains for it",
            "state": "done",
            "finished": "2026-12-30T20:33:10Z"
          },
          {
            "id": "bases",
            "name": "GroupCommand, LeafCommand and GuildLeafCommand",
            "state": "done",
            "finished": "2026-12-30T20:33:15Z"
          },
          {
            "id": "function",
            "name": "FunctionCommand",
            "state": "done",
            "finished": "2026-12-30T20:33:21Z"
          },
          {
            "id": "dump",
            "name": "the ABI dump written and reviewed",
            "state": "done",
            "finished": "2026-12-30T20:33:27Z"
          },
          {
            "id": "tests",
            "name": "the root, the bases, the function and the surface",
            "state": "done",
            "finished": "2026-12-30T20:34:46Z"
          }
        ],
        "started": "2026-12-30T20:30:40Z",
        "finished": "2026-12-30T20:34:46Z",
        "report": "The root Command, the bases GroupCommand, LeafCommand and GuildLeafCommand, and FunctionCommand are in bottools-core, and a tree takes each as a ready-made part. The ABI dump gains the plan's 30 lines and changes none, and the module's check passes with 1003 tests."
      },
      {
        "id": "s2",
        "name": "Both styles in step",
        "state": "done",
        "rows": [
          "command-bases",
          "the-handler",
          "both-styles-table"
        ],
        "brief": "Each feature gives the same nodes whether it is written in a block or as a class, from this module or from another",
        "kind": "work",
        "steps": [
          {
            "id": "table",
            "name": "each feature written both ways",
            "state": "done",
            "finished": "2026-12-30T20:35:02Z"
          },
          {
            "id": "smoke",
            "name": "a whole definition written as classes",
            "state": "done",
            "finished": "2026-12-30T20:35:11Z"
          },
          {
            "id": "linkage",
            "name": "classes of another module",
            "state": "done",
            "finished": "2026-12-30T20:35:48Z"
          }
        ],
        "started": "2026-12-30T20:34:46Z",
        "finished": "2026-12-30T20:35:48Z",
        "report": "Each feature that the builder and a class can both state gives the same nodes and the same handler behaviour in a test of its own, and classes compiled in bottools-data-sqlite freeze into a tree. The checks of both modules pass, with 1014 tests in bottools-core and 40 in bottools-data-sqlite."
      },
      {
        "id": "s3",
        "name": "The closed member set",
        "state": "done",
        "rows": [
          "closed-member-set",
          "guard-and-probe"
        ],
        "brief": "A test holds the open classes to the members written in it",
        "kind": "work",
        "steps": [
          {
            "id": "input",
            "name": "the ABI dump as an input of the tests",
            "state": "done",
            "finished": "2026-12-30T20:36:17Z"
          },
          {
            "id": "guard",
            "name": "the comparison with the dump",
            "state": "done",
            "finished": "2026-12-30T20:36:48Z"
          }
        ],
        "started": "2026-12-30T20:35:48Z",
        "finished": "2026-12-30T20:36:48Z",
        "report": "A gating test compares the ABI dump's blocks of the open command classes with the members written in it, and the dump is an input of the module's tests, so they run again when it changes. The module's check passes with 1015 tests."
      },
      {
        "id": "s4",
        "name": "The order of declarations",
        "state": "done",
        "rows": [
          "declaration-order-rule"
        ],
        "brief": "A property read above its declaration fails the build in every module",
        "kind": "work",
        "steps": [
          {
            "id": "order",
            "name": "the one place that breaks the rule",
            "state": "done",
            "finished": "2026-12-30T20:36:58Z"
          },
          {
            "id": "rule",
            "name": "the detekt configuration and its copy",
            "state": "done",
            "finished": "2026-12-30T20:37:13Z"
          },
          {
            "id": "tests",
            "name": "the configuration and a build that breaks the rule",
            "state": "done",
            "finished": "2026-12-30T20:39:20Z"
          }
        ],
        "started": "2026-12-30T20:36:48Z",
        "finished": "2026-12-30T20:39:20Z",
        "report": "detekt's PropertyUsedBeforeDeclaration is on for every source of every module, the one property that was read above its declaration has moved up, and a sample build that breaks the rule fails its check. detekt passes in every module, and so do the check of bottools-core, the quick tests of the build logic and the rule's own five cases."
      },
      {
        "id": "s5",
        "name": "The API reference",
        "state": "done",
        "rows": [
          "protected-members-in-the-reference"
        ],
        "brief": "The API reference holds the protected members of a class that is made to be extended",
        "kind": "work",
        "steps": [
          {
            "id": "convention",
            "name": "protected members in every module's reference",
            "state": "done",
            "finished": "2026-12-30T20:40:42Z"
          },
          {
            "id": "test",
            "name": "the page of one in an aggregate",
            "state": "done",
            "finished": "2026-12-30T20:43:33Z"
          }
        ],
        "started": "2026-12-30T20:39:20Z",
        "finished": "2026-12-30T20:43:33Z",
        "report": "The convention every module applies documents protected members as well as public ones, and the aggregated reference holds the pages of add, settings and handle of the command classes. A sample build shows the page of a protected member in its aggregate."
      },
      {
        "id": "s6",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "The repository's documents describe the command classes",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "README.md",
            "state": "done",
            "finished": "2026-12-30T20:43:38Z"
          },
          {
            "id": "changelog",
            "name": "CHANGELOG.md",
            "state": "done",
            "finished": "2026-12-30T20:43:38Z"
          },
          {
            "id": "contributing",
            "name": "CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-30T20:43:38Z"
          }
        ],
        "started": "2026-12-30T20:43:33Z",
        "finished": "2026-12-30T20:43:46Z",
        "report": "The README names the ways to write a command as a class, the changelog has its entry, and the contributing guide states the rule on the order of declarations, the closed members of the open classes and the test that holds both styles together."
      },
      {
        "id": "s7",
        "name": "Proof",
        "state": "done",
        "rows": [
          "abi-dump-and-version"
        ],
        "brief": "The modules, the API reference and the build's own tests pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "modules",
            "name": "check bottools-core and bottools-data-sqlite",
            "state": "done",
            "finished": "2026-12-30T20:43:57Z"
          },
          {
            "id": "detekt",
            "name": "every module",
            "state": "done",
            "finished": "2026-12-30T20:44:04Z"
          },
          {
            "id": "reference",
            "name": "the umbrella's jars and the aggregated reference",
            "state": "done",
            "finished": "2026-12-30T20:44:10Z"
          },
          {
            "id": "build",
            "name": "the tests of build-logic",
            "state": "done",
            "finished": "2026-12-30T20:51:11Z"
          }
        ],
        "started": "2026-12-30T20:43:46Z",
        "finished": "2026-12-30T20:51:11Z",
        "report": "The checks of bottools-core and bottools-data-sqlite pass with 1015 and 40 tests, detekt passes in every module, the umbrella's jars and the aggregated API reference hold the new classes, and all 177 tests of the build logic pass.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [
      {
        "text": "How far the protected members in the API reference reach: every module, `bottools-core` alone, or not in this change",
        "raised": "plan-stage",
        "ref": "plan.md#510-the-api-reference",
        "shownOpen": "2026-12-30T00:46:45Z",
        "resolved": "2026-12-30T20:23:07Z"
      },
      {
        "text": "How far the detekt rule on the order of declarations reaches: every source of every module, or the folders that hold commands",
        "raised": "plan-stage",
        "ref": "plan.md#59-the-order-of-declarations",
        "shownOpen": "2026-12-30T00:46:45Z",
        "resolved": "2026-12-30T20:23:07Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-30T23:56:45Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-29T23:09:42Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-29T23:09:42Z",
          "ended": "2026-12-30T00:01:40Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-29T23:09:42Z"
          },
          "detail": "Sized; the interview starts."
        }
      ],
      "plan": [
        {
          "since": "2026-12-30T00:01:40Z",
          "ended": "2026-12-30T00:48:51Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-30T00:46:45Z"
          },
          "detail": "`consequences.md` records the published artifacts, the blast radius, what the later units take, eight known gaps and four follow-ups.",
          "open": [
            {
              "text": "How far the protected members in the API reference reach: every module, `bottools-core` alone, or not in this change",
              "raised": "plan-stage",
              "ref": "plan.md#510-the-api-reference",
              "shownOpen": "2026-12-30T00:46:45Z"
            },
            {
              "text": "How far the detekt rule on the order of declarations reaches: every source of every module, or the folders that hold commands",
              "raised": "plan-stage",
              "ref": "plan.md#59-the-order-of-declarations",
              "shownOpen": "2026-12-30T00:46:45Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-30T00:01:40Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-30T00:01:40Z",
                "finished": "2026-12-30T00:01:41Z",
                "report": "The landed definitions fit the design as built, the classes compile and freeze over them, and the design needs no change."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-30T00:01:41Z",
                "finished": "2026-12-30T00:26:38Z",
                "report": "The plan is drafted: five classes, their tests, the guard of the closed member set, the table of both styles, the rule on the order of declarations and the API reference, in seven stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-30T00:26:38Z",
                "finished": "2026-12-30T00:35:45Z",
                "report": "The plan is accepted: it agrees with the phase design and the landed definitions, a full build of a copy passes with every test, and two questions are open, on how far the protected members in the API reference and the detekt rule reach.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-30T00:35:45Z",
                "finished": "2026-12-30T00:46:45Z",
                "report": "`consequences.md` records the published artifacts, the blast radius, what the later units take, eight known gaps and four follow-ups."
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-30T00:46:45Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "How far do the protected members in the API reference reach?",
              "options": [
                "Every module, through the convention of build-logic",
                "bottools-core alone, in its build script",
                "Not in this change"
              ],
              "answer": "Every module, through the convention of `build-logic`",
              "asked": "2026-12-30T00:48:51Z",
              "answered": "2026-12-30T20:23:07Z"
            },
            {
              "text": "How far does the detekt rule on the order of declarations reach?",
              "options": [
                "Every source of every module",
                "The folders that hold commands"
              ],
              "answer": "Every source of every module",
              "asked": "2026-12-30T00:48:51Z",
              "answered": "2026-12-30T20:23:07Z"
            }
          ]
        },
        {
          "since": "2026-12-30T20:23:07Z",
          "ended": "2026-12-30T20:28:19Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-30T20:23:07Z"
          },
          "detail": "The API reference shows protected members in every module, and the detekt rule holds for every source of every module.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-30T00:01:40Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-30T00:01:40Z",
                "finished": "2026-12-30T00:01:41Z",
                "report": "The landed definitions fit the design as built, the classes compile and freeze over them, and the design needs no change."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-30T00:01:41Z",
                "finished": "2026-12-30T00:26:38Z",
                "report": "The plan is drafted: five classes, their tests, the guard of the closed member set, the table of both styles, the rule on the order of declarations and the API reference, in seven stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-30T00:26:38Z",
                "finished": "2026-12-30T00:35:45Z",
                "report": "The plan is accepted: it agrees with the phase design and the landed definitions, a full build of a copy passes with every test, and two questions are open, on how far the protected members in the API reference and the detekt rule reach.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-30T00:35:45Z",
                "finished": "2026-12-30T00:46:45Z",
                "report": "`consequences.md` records the published artifacts, the blast radius, what the later units take, eight known gaps and four follow-ups."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-30T00:46:45Z",
                "finished": "2026-12-30T20:28:19Z",
                "report": "The plan holds both decisions: the API reference shows protected members in every module, and the rule on the order of declarations covers every source of every module."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-30T20:28:19Z",
          "ended": "2026-12-30T20:30:40Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-30T20:28:19Z"
          },
          "detail": "The plan holds both decisions: the API reference shows protected members in every module, and the rule on the order of declarations covers every source of every module.",
          "branch": "feat/issue-112-command-classes"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-30T20:30:40Z",
          "ended": "2026-12-30T20:52:05Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-30T20:51:11Z",
            "note": "s7 reported done; Quality Review next"
          },
          "detail": "The checks of bottools-core and bottools-data-sqlite pass with 1015 and 40 tests, detekt passes in every module, the umbrella's jars and the aggregated API reference hold the new classes, and all 177 tests of the build logic pass.",
          "stages": [
            {
              "id": "s1",
              "name": "The command classes",
              "state": "done",
              "rows": [
                "command-bases",
                "stating-a-definition",
                "the-handler",
                "function-command",
                "class-as-a-part",
                "closed-member-set",
                "abi-dump-and-version"
              ],
              "brief": "A command can be written as a class, which is mounted, frozen and refused as any ready-made part is",
              "kind": "work",
              "steps": [
                {
                  "id": "root",
                  "name": "Command and what the scope's record gains for it",
                  "state": "done",
                  "finished": "2026-12-30T20:33:10Z"
                },
                {
                  "id": "bases",
                  "name": "GroupCommand, LeafCommand and GuildLeafCommand",
                  "state": "done",
                  "finished": "2026-12-30T20:33:15Z"
                },
                {
                  "id": "function",
                  "name": "FunctionCommand",
                  "state": "done",
                  "finished": "2026-12-30T20:33:21Z"
                },
                {
                  "id": "dump",
                  "name": "the ABI dump written and reviewed",
                  "state": "done",
                  "finished": "2026-12-30T20:33:27Z"
                },
                {
                  "id": "tests",
                  "name": "the root, the bases, the function and the surface",
                  "state": "done",
                  "finished": "2026-12-30T20:34:46Z"
                }
              ],
              "started": "2026-12-30T20:30:40Z",
              "finished": "2026-12-30T20:34:46Z",
              "report": "The root Command, the bases GroupCommand, LeafCommand and GuildLeafCommand, and FunctionCommand are in bottools-core, and a tree takes each as a ready-made part. The ABI dump gains the plan's 30 lines and changes none, and the module's check passes with 1003 tests."
            },
            {
              "id": "s2",
              "name": "Both styles in step",
              "state": "done",
              "rows": [
                "command-bases",
                "the-handler",
                "both-styles-table"
              ],
              "brief": "Each feature gives the same nodes whether it is written in a block or as a class, from this module or from another",
              "kind": "work",
              "steps": [
                {
                  "id": "table",
                  "name": "each feature written both ways",
                  "state": "done",
                  "finished": "2026-12-30T20:35:02Z"
                },
                {
                  "id": "smoke",
                  "name": "a whole definition written as classes",
                  "state": "done",
                  "finished": "2026-12-30T20:35:11Z"
                },
                {
                  "id": "linkage",
                  "name": "classes of another module",
                  "state": "done",
                  "finished": "2026-12-30T20:35:48Z"
                }
              ],
              "started": "2026-12-30T20:34:46Z",
              "finished": "2026-12-30T20:35:48Z",
              "report": "Each feature that the builder and a class can both state gives the same nodes and the same handler behaviour in a test of its own, and classes compiled in bottools-data-sqlite freeze into a tree. The checks of both modules pass, with 1014 tests in bottools-core and 40 in bottools-data-sqlite."
            },
            {
              "id": "s3",
              "name": "The closed member set",
              "state": "done",
              "rows": [
                "closed-member-set",
                "guard-and-probe"
              ],
              "brief": "A test holds the open classes to the members written in it",
              "kind": "work",
              "steps": [
                {
                  "id": "input",
                  "name": "the ABI dump as an input of the tests",
                  "state": "done",
                  "finished": "2026-12-30T20:36:17Z"
                },
                {
                  "id": "guard",
                  "name": "the comparison with the dump",
                  "state": "done",
                  "finished": "2026-12-30T20:36:48Z"
                }
              ],
              "started": "2026-12-30T20:35:48Z",
              "finished": "2026-12-30T20:36:48Z",
              "report": "A gating test compares the ABI dump's blocks of the open command classes with the members written in it, and the dump is an input of the module's tests, so they run again when it changes. The module's check passes with 1015 tests."
            },
            {
              "id": "s4",
              "name": "The order of declarations",
              "state": "done",
              "rows": [
                "declaration-order-rule"
              ],
              "brief": "A property read above its declaration fails the build in every module",
              "kind": "work",
              "steps": [
                {
                  "id": "order",
                  "name": "the one place that breaks the rule",
                  "state": "done",
                  "finished": "2026-12-30T20:36:58Z"
                },
                {
                  "id": "rule",
                  "name": "the detekt configuration and its copy",
                  "state": "done",
                  "finished": "2026-12-30T20:37:13Z"
                },
                {
                  "id": "tests",
                  "name": "the configuration and a build that breaks the rule",
                  "state": "done",
                  "finished": "2026-12-30T20:39:20Z"
                }
              ],
              "started": "2026-12-30T20:36:48Z",
              "finished": "2026-12-30T20:39:20Z",
              "report": "detekt's PropertyUsedBeforeDeclaration is on for every source of every module, the one property that was read above its declaration has moved up, and a sample build that breaks the rule fails its check. detekt passes in every module, and so do the check of bottools-core, the quick tests of the build logic and the rule's own five cases."
            },
            {
              "id": "s5",
              "name": "The API reference",
              "state": "done",
              "rows": [
                "protected-members-in-the-reference"
              ],
              "brief": "The API reference holds the protected members of a class that is made to be extended",
              "kind": "work",
              "steps": [
                {
                  "id": "convention",
                  "name": "protected members in every module's reference",
                  "state": "done",
                  "finished": "2026-12-30T20:40:42Z"
                },
                {
                  "id": "test",
                  "name": "the page of one in an aggregate",
                  "state": "done",
                  "finished": "2026-12-30T20:43:33Z"
                }
              ],
              "started": "2026-12-30T20:39:20Z",
              "finished": "2026-12-30T20:43:33Z",
              "report": "The convention every module applies documents protected members as well as public ones, and the aggregated reference holds the pages of add, settings and handle of the command classes. A sample build shows the page of a protected member in its aggregate."
            },
            {
              "id": "s6",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "The repository's documents describe the command classes",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "README.md",
                  "state": "done",
                  "finished": "2026-12-30T20:43:38Z"
                },
                {
                  "id": "changelog",
                  "name": "CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-30T20:43:38Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-30T20:43:38Z"
                }
              ],
              "started": "2026-12-30T20:43:33Z",
              "finished": "2026-12-30T20:43:46Z",
              "report": "The README names the ways to write a command as a class, the changelog has its entry, and the contributing guide states the rule on the order of declarations, the closed members of the open classes and the test that holds both styles together."
            },
            {
              "id": "s7",
              "name": "Proof",
              "state": "done",
              "rows": [
                "abi-dump-and-version"
              ],
              "brief": "The modules, the API reference and the build's own tests pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "modules",
                  "name": "check bottools-core and bottools-data-sqlite",
                  "state": "done",
                  "finished": "2026-12-30T20:43:57Z"
                },
                {
                  "id": "detekt",
                  "name": "every module",
                  "state": "done",
                  "finished": "2026-12-30T20:44:04Z"
                },
                {
                  "id": "reference",
                  "name": "the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-30T20:44:10Z"
                },
                {
                  "id": "build",
                  "name": "the tests of build-logic",
                  "state": "done",
                  "finished": "2026-12-30T20:51:11Z"
                }
              ],
              "started": "2026-12-30T20:43:46Z",
              "finished": "2026-12-30T20:51:11Z",
              "report": "The checks of bottools-core and bottools-data-sqlite pass with 1015 and 40 tests, detekt passes in every module, the umbrella's jars and the aggregated API reference hold the new classes, and all 177 tests of the build logic pass.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-30T20:52:05Z",
          "ended": "2026-12-30T20:57:49Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-30T20:52:05Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-30",
              "at": "2026-12-30T20:57:49Z",
              "findings": {
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "The code review has no finding, and all 1154 tests that ran passed, in 163 classes. The five findings, one of them minor, all ask for work on the tests: the server-only class in the gating set, and its freeze; one command shared by the trees of several threads; a handler called across modules; and clearer names. The plan is taken up again beside the fixes, to settle what a test across modules can show while nothing outside `bottools-core` can run a handler. A second review follows."
            }
          ]
        },
        {
          "since": "2026-12-30T21:09:21Z",
          "ended": "2026-12-30T21:12:36Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-30T21:09:21Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-30",
              "at": "2026-12-30T21:12:36Z",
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
      ],
      "remediation": [
        {
          "since": "2026-12-30T20:57:49Z",
          "ended": "2026-12-30T21:09:21Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-30T21:09:21Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "Five cases are new and one holds a server-only class too, nine names state their claim, and the plan gives the call of a handler across modules to the fake context of #122. The checks of bottools-core and bottools-data-sqlite pass with 1020 and 40 tests.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-30T20:57:49Z",
                "finished": "2026-12-30T21:09:21Z",
                "report": "Five cases are new and one holds a server-only class too, nine names state their claim, and the plan gives the call of a handler across modules to the fake context of #122. The checks of bottools-core and bottools-data-sqlite pass with 1020 and 40 tests."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-30T20:57:49Z",
                "finished": "2026-12-30T21:09:21Z",
                "report": "Five cases are new and one holds a server-only class too, nine names state their claim, and the plan gives the call of a handler across modules to the fake context of #122. The checks of bottools-core and bottools-data-sqlite pass with 1020 and 40 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-30T21:09:21Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-30",
              "at": "2026-12-30T20:57:49Z",
              "findings": {
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "The code review has no finding, and all 1154 tests that ran passed, in 163 classes. The five findings, one of them minor, all ask for work on the tests: the server-only class in the gating set, and its freeze; one command shared by the trees of several threads; a handler called across modules; and clearer names. The plan is taken up again beside the fixes, to settle what a test across modules can show while nothing outside `bottools-core` can run a handler. A second review follows."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-30T21:12:36Z",
          "ended": "2026-12-30T23:40:10Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-30T22:11:54Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-30T21:14:35Z",
                "finished": "2026-12-30T21:24:59Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-30T21:24:59Z",
                "finished": "2026-12-30T21:42:44Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-30T21:42:44Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-30T21:42:44Z",
                "finished": "2026-12-30T21:56:48Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-30T21:56:48Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-30T21:56:48Z",
                "finished": "2026-12-30T22:07:40Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-30T22:07:40Z",
                "finished": "2026-12-30T22:11:54Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-30T23:40:10Z",
          "ended": "2026-12-30T23:41:32Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-30T23:40:10Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-30T23:41:32Z",
          "ended": "2026-12-30T23:56:45Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-30T23:51:50Z"
          },
          "detail": "Landed in PR #140."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-30",
        "at": "2026-12-30T20:57:49Z",
        "findings": {
          "test": 5,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "note": "The code review has no finding, and all 1154 tests that ran passed, in 163 classes. The five findings, one of them minor, all ask for work on the tests: the server-only class in the gating set, and its freeze; one command shared by the trees of several threads; a handler called across modules; and clearer names. The plan is taken up again beside the fixes, to settle what a test across modules can show while nothing outside `bottools-core` can run a handler. A second review follows."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-30",
        "at": "2026-12-30T21:12:36Z",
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
        "text": "How far do the protected members in the API reference reach?",
        "options": [
          "Every module, through the convention of build-logic",
          "bottools-core alone, in its build script",
          "Not in this change"
        ],
        "answer": "Every module, through the convention of `build-logic`",
        "asked": "2026-12-30T00:48:51Z",
        "answered": "2026-12-30T20:23:07Z"
      },
      {
        "step": "plan",
        "text": "How far does the detekt rule on the order of declarations reach?",
        "options": [
          "Every source of every module",
          "The folders that hold commands"
        ],
        "answer": "Every source of every module",
        "asked": "2026-12-30T00:48:51Z",
        "answered": "2026-12-30T20:23:07Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-30T00:48:51Z",
        "ended": "2026-12-30T20:23:07Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-30T21:14:35Z",
          "finished": "2026-12-30T21:24:59Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-30T21:24:59Z",
          "finished": "2026-12-30T21:42:44Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-30T21:42:44Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-30T21:42:44Z",
          "finished": "2026-12-30T21:56:48Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-30T21:56:48Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-30T21:56:48Z",
          "finished": "2026-12-30T22:07:40Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-30T22:07:40Z",
          "finished": "2026-12-30T22:11:54Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified, in #5's run",
      "date": "2026-12-28",
      "ref": "../research/README.md",
      "note": "written on this board at sized from #5's findings on open command classes in Kotlin, on two ways to define a command and on the old command kinds, and architecture §2.1, with this unit's row in §13.1; the code, the README, the changelog and the ABI dump are read as #111 left them"
    },
    {
      "column": "considered",
      "label": "Architecture final, in #5's run",
      "date": "2026-12-28",
      "ref": "../architecture.md",
      "note": "the options #5's architecture weighed for this unit: §7.3, its alternatives (§12) and its settled considerations on the shape of the classes, the spelling of `add`, the ready-made verbs, the tier and the names (§15), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-30",
      "ref": "plan.md",
      "note": "seven stages, from the command classes to one that proves the modules, the API reference and the build's own tests, with the consequences; the plan adds a part, the protected members in the API reference, and the options it weighed on the two leaf classes, the internal declaration, the builder's marker, a function command's settings, equality, the reach of the detekt rule and the probe as a test"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-30",
      "ref": "PR #140",
      "note": "merged as 7cabb6e"
    }
  ],
  "trail": [
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-30",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-30",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The landed definitions fit the design as built, the classes compile and freeze over them, and the design needs no change."
    },
    {
      "date": "2026-12-30",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: five classes, their tests, the guard of the closed member set, the table of both styles, the rule on the order of declarations and the API reference, in seven stages."
    },
    {
      "date": "2026-12-30",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: it agrees with the phase design and the landed definitions, a full build of a copy passes with every test, and two questions are open, on how far the protected members in the API reference and the detekt rule reach."
    },
    {
      "date": "2026-12-30",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — `consequences.md` records the published artifacts, the blast radius, what the later units take, eight known gaps and four follow-ups."
    },
    {
      "date": "2026-12-30",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (Two questions on the plan: how far the protected members in the API reference reach, and how far the detekt rule on the order of declarations reaches.)"
    },
    {
      "date": "2026-12-30",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Open point resolved: How far the protected members in the API reference reach: every module, `bottools-core` alone, or not in this change",
      "ref": "plan.md#510-the-api-reference"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Open point resolved: How far the detekt rule on the order of declarations reaches: every source of every module, or the folders that hold commands",
      "ref": "plan.md#59-the-order-of-declarations"
    },
    {
      "date": "2026-12-30",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Branch `feat/issue-112-command-classes` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "s1 done; s2 current: Both styles in step"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "s2 done; s3 current: The closed member set"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "s3 done; s4 current: The order of declarations"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "s4 done; s5 current: The API reference"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "s5 done; s6 current: Documents"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "s6 done; s7 current: Proof"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Quality Review 1: changes requested, 5 findings (1 minor, 4 other; 5 test)"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Plan re-pass for Quality Review 1's findings | Fixes for Quality Review 1's findings"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "Landed in PR #140, merge 7cabb6e",
      "ref": "PR #140"
    }
  ],
  "rows": [
    {
      "id": "command-bases",
      "group": "Code",
      "name": "The bases `Command`, `GroupCommand`, `LeafCommand` and `GuildLeafCommand`",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "No class can be extended to write a command. Core has the builder's scopes alone. The old library has one base for a command that runs and a command that holds others, and a second one for a child, which enters itself in its parent while it is constructed.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandScope.kt:22` — the scope, today the one place where a command is declared",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:57` — the one old base, for a command with a handler and for one with children",
          "`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:10` — a child hands itself to its parent before it is built"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.2",
        "link": "../research/old-archetypes-and-blast-radius.md#subcommand-csubcommandkt9"
      },
      "options": [
        {
          "id": "two-bases-one-root",
          "name": "`GroupCommand` and `LeafCommand` under one root, `Command`",
          "verdict": "accepted",
          "why": "A missing handler is a compile error, and a group cannot have one. `GuildLeafCommand` is the leaf whose handler gets a `GuildCommandContext`. The root's constructor is `internal`, so only the library's bases extend it.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "one-command-base",
          "name": "One `Command` base that either handles or holds parts",
          "verdict": "declined",
          "why": "Its handler cannot be abstract, so a class that does both, or neither, is not found at start-up without reflection over the consumer's class.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "handler-given-in-init",
          "name": "One `Command` base with the handler given by a call in `init`",
          "verdict": "declined",
          "why": "It finds both mistakes at the freeze, where the two bases find them at compile time.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "a-type-for-a-child",
          "name": "A class of its own for a child, as the old `SubCommand`",
          "verdict": "declined",
          "why": "A `GroupCommand` or a `LeafCommand` is a top-level command or a child by where it is added.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes"
        },
        {
          "id": "guild-leaf-below-the-leaf",
          "name": "`GuildLeafCommand` as a subclass of `LeafCommand`",
          "verdict": "declined",
          "why": "Its handler takes another type, a `GuildCommandContext`, so it stands beside the leaf and repeats a few lines.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-root-and-the-three-bases"
        },
        {
          "id": "shared-leaf-base",
          "name": "A public base that the two leaf classes share",
          "verdict": "declined",
          "why": "It would have to be public and could do nothing: it adds a name and no capability.",
          "source": "plan.md §4, §5.2",
          "link": "plan.md#52-the-root-and-the-three-bases"
        },
        {
          "id": "narrowed-declaration",
          "name": "An override in each class that narrows the internal `declaration` to its exact type",
          "verdict": "declined",
          "why": "It would put a public member named `getDeclaration$…` into the ABI dump. Each class keeps the exact type in a private property instead.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-root-and-the-three-bases"
        },
        {
          "id": "marker-on-the-classes",
          "name": "The builder's marker, `BotToolsDsl`, on the classes",
          "verdict": "declined",
          "why": "A handler or a block written inside a class would then need a label to reach the members of that class.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-root-and-the-three-bases"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Three open bases, `GroupCommand`, `LeafCommand` and `GuildLeafCommand`, stand under one root, `Command`.",
            "ref": "plan.md#52-the-root-and-the-three-bases",
            "excerpt": {
              "ref": "plan.md#52-the-root-and-the-three-bases",
              "heading": "5.2 The root and the three bases",
              "paragraph": "`Command` holds the name and the description. Its constructor is `internal`, so every class below it is the library's own or extends one of the three bases. · Each class owns one declaration, made in its constructor over a seal of its own: a `GroupDeclaration`, or a `LeafDeclaration` with the kind of function that its context needs. A builder's block writes to the same types, so a class can state nothing that a block cannot, and the freeze needs no rule for a class. · `declaration` has the root's type in every class. An override that narrowed this `internal` property would put a public member …",
              "hash": "3b20b98f96f4"
            }
          },
          {
            "text": "The root's constructor is internal, so a consumer's class extends one of the three bases.",
            "ref": "plan.md#52-the-root-and-the-three-bases",
            "excerpt": {
              "ref": "plan.md#52-the-root-and-the-three-bases",
              "heading": "5.2 The root and the three bases",
              "paragraph": "`Command` holds the name and the description. Its constructor is `internal`, so every class below it is the library's own or extends one of the three bases. · Each class owns one declaration, made in its constructor over a seal of its own: a `GroupDeclaration`, or a `LeafDeclaration` with the kind of function that its context needs. A builder's block writes to the same types, so a class can state nothing that a block cannot, and the freeze needs no rule for a class. · `declaration` has the root's type in every class. An override that narrowed this `internal` property would put a public member …",
              "hash": "3b20b98f96f4"
            }
          },
          {
            "text": "`GuildLeafCommand` stands beside `LeafCommand` and not below it, because its handler takes another type.",
            "ref": "plan.md#52-the-root-and-the-three-bases",
            "excerpt": {
              "ref": "plan.md#52-the-root-and-the-three-bases",
              "heading": "5.2 The root and the three bases",
              "paragraph": "`Command` holds the name and the description. Its constructor is `internal`, so every class below it is the library's own or extends one of the three bases. · Each class owns one declaration, made in its constructor over a seal of its own: a `GroupDeclaration`, or a `LeafDeclaration` with the kind of function that its context needs. A builder's block writes to the same types, so a class can state nothing that a block cannot, and the freeze needs no rule for a class. · `declaration` has the root's type in every class. An override that narrowed this `internal` property would put a public member …",
              "hash": "3b20b98f96f4"
            }
          },
          {
            "text": "A class records into the same declaration as a builder's block, so it can state nothing that a block cannot.",
            "ref": "plan.md#52-the-root-and-the-three-bases",
            "excerpt": {
              "ref": "plan.md#52-the-root-and-the-three-bases",
              "heading": "5.2 The root and the three bases",
              "paragraph": "`Command` holds the name and the description. Its constructor is `internal`, so every class below it is the library's own or extends one of the three bases. · Each class owns one declaration, made in its constructor over a seal of its own: a `GroupDeclaration`, or a `LeafDeclaration` with the kind of function that its context needs. A builder's block writes to the same types, so a class can state nothing that a block cannot, and the freeze needs no rule for a class. · `declaration` has the root's type in every class. An override that narrowed this `internal` property would put a public member …",
              "hash": "3b20b98f96f4"
            }
          }
        ],
        "defense": "A class owns the same records that a builder's block writes to, so the freeze needs no rule for a class and the two styles cannot differ in what they state. The internal constructor keeps every class below the root the library's own, or a subclass of one of the three bases. The two leaf classes repeat a few lines, which avoids a public type that could do nothing.",
        "steps": [
          {
            "id": "s1.root",
            "what": "Add the root `Command`, with its name, its description and a seal of its own.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Command.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-commanddefinitioncommandkt"
          },
          {
            "id": "s1.bases",
            "what": "Add `GroupCommand`, `LeafCommand` and `GuildLeafCommand`, each over one declaration.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/GroupCommand.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafCommand.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-commanddefinitiongroupcommandkt"
          },
          {
            "id": "s1.tests",
            "what": "Test what a group class gives the freeze, and which function a handler inside it calls.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/GroupCommandTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#groupcommandtest-5-cases-s1"
          },
          {
            "id": "s2.linkage",
            "what": "Test the bases extended from another module, with a base there whose `handle` is final.",
            "files": [
              "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/CommandClassesLinkageTest.kt"
            ],
            "check": "`./gradlew :bottools-data-sqlite:check`",
            "link": "plan.md#84-integration-and-nonfunctional-sets"
          }
        ],
        "tests": [
          "component — `GroupCommandTest` (new, 5 cases): the order of the commands, an empty group, a group added to itself, a command read too early, and a handler that calls the function its group delegates to",
          "integration — `CommandClassesLinkageTest` (new, 1 case): classes of `bottools-data-sqlite` extend the bases and freeze into a tree"
        ],
        "risks": [
          "The five names, their constructors and the six members are fixed for good at the first release",
          "A call meant for an inner block can reach the class around it: it compiles, and throws when the tree is built or the handler runs",
          "The function a handler calls through a delegated interface is tested with a stand-in, until #8 writes `OnlineSupport`"
        ],
        "source": "plan.md §5.2, §6.1 to §6.3, §8.3, §8.4, §9",
        "link": "plan.md#52-the-root-and-the-three-bases"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The three bases were built under one root, `Command`, in `bottools-core`.",
            "state": "as-planned"
          },
          {
            "text": "The root's constructor was made internal, so a class of another module can extend only the three bases.",
            "state": "as-planned"
          },
          {
            "text": "`GuildLeafCommand` was built as a class of its own under the root. The two leaf classes repeat a few lines.",
            "state": "as-planned"
          },
          {
            "text": "Each class was given the same declaration that a builder's block writes to, over a seal of its own.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "No handler of a class from another module runs in this change. `CommandClassesLinkageTest` builds a tree of such classes and stops there, and the fake context of #122 runs the first one.",
            "why": "A leaf gives its handler to core alone, so a test of another module cannot call it. Core's own tests make the same call on classes that are compiled apart from the bases too.",
            "ref": "0d5937b",
            "link": "plan.md#511-tiers-and-linkage",
            "when": "Correction, answering Quality Review 1"
          }
        ]
      }
    },
    {
      "id": "stating-a-definition",
      "group": "Code",
      "name": "How a subclass states its definition: `add` and `settings`",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "A class has no safe way to state its options, its children and its settings. The old base reads open members in its own `init`, before the subclass exists, and adds a part with a `plus` that changes its receiver.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:120` — the base's `init` calls two functions that touch the subclass's open texts",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:318` — `plus` adds an option to the command it is called on",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:16` — the `init` compares the object's exact class to decide whether to add its parts",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/NodeSettings.kt:20` — a node's settings, which only the builder's blocks reach"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#faults"
      },
      "options": [
        {
          "id": "final-calls-while-constructed",
          "name": "The name and the description as constructor arguments, and everything else by calls of the final members `add` and `settings`",
          "verdict": "accepted",
          "why": "The calls stand in property initialisers and `init` blocks and write only into the base's own state, which exists before any property of the subclass. `add` is one verb for options, children and parts, and returns the option it registers. `settings` is a `NodeSettings` in a group and a `LeafSettings` in a leaf.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes"
        },
        {
          "id": "overridable-members",
          "name": "Overridable `name`, `description` and `options` members, read at the freeze",
          "verdict": "declined",
          "why": "Each is a read the base must postpone with no help from the compiler, and a permanent name in every consumer's class.",
          "wins": "a compiler diagnostic for an open member used during construction",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "lambda-to-the-base-constructor",
          "name": "A lambda passed to the base constructor and run there",
          "verdict": "declined",
          "why": "It runs before the subclass exists.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "hook-after-construction",
          "name": "A hook that is called once the object is constructed",
          "verdict": "declined",
          "why": "It is one more open member, and it is not needed: parts are added in `init`.",
          "signature": "setup()",
          "source": "../research/open-command-classes-in-kotlin.md F3",
          "link": "../research/open-command-classes-in-kotlin.md#f3-where-a-subclass-states-its-definition"
        },
        {
          "id": "options-as-delegates",
          "name": "Options as delegates",
          "verdict": "declined",
          "why": "The property looks as if it held the value of one invocation.",
          "wins": "command objects made anew for each invocation",
          "signature": "val city by stringOption(…)",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "separate-registration",
          "name": "An option made first and registered by a second call",
          "verdict": "declined",
          "why": "The second call can be forgotten, and reading the option then fails only when the command runs.",
          "signature": "options(city)",
          "source": "../research/open-command-classes-in-kotlin.md F7",
          "link": "../research/open-command-classes-in-kotlin.md#f7-options-as-members-of-the-class"
        },
        {
          "id": "plus-that-adds",
          "name": "`this + part`, the old library's spelling",
          "verdict": "declined",
          "why": "A `plus` that changes its receiver reads as making a new value, and it cannot return the option it registers.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "plus-assign",
          "name": "`this += part`, Kotlin's operator for adding in place",
          "verdict": "declined",
          "why": "It takes one part at a time, is rare in a class body and cannot return an option either.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "unary-plus",
          "name": "`+part`",
          "verdict": "declined",
          "why": "A dropped `+` leaves an expression that adds nothing, with no error.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A subclass gives its name and its description as arguments of its base's constructor.",
            "ref": "plan.md#53-what-a-subclass-states-and-where",
            "excerpt": {
              "ref": "plan.md#53-what-a-subclass-states-and-where",
              "heading": "5.3 What a subclass states, and where",
              "paragraph": "`add` and `settings` are `protected` and `final`, and write into the base alone, which Kotlin completes before it sets the first property of a subclass. A subclass calls them in a property or in an `init` block, as often as it likes. · The order is the order of the calls, a base's options and commands before its subclass's. · The settings are those of a block and behave as they do there (#111's plan, §5.5). The commands of a group take its visibility where they state none, its access combines with theirs, and its help is its own. · A fault of the definition throws nothing while a class is …",
              "hash": "0d238d7a7246"
            }
          },
          {
            "text": "One verb, `add`, declares options, commands and parts, and returns an option with its own type.",
            "ref": "plan.md#53-what-a-subclass-states-and-where",
            "excerpt": {
              "ref": "plan.md#53-what-a-subclass-states-and-where",
              "heading": "5.3 What a subclass states, and where",
              "paragraph": "`add` and `settings` are `protected` and `final`, and write into the base alone, which Kotlin completes before it sets the first property of a subclass. A subclass calls them in a property or in an `init` block, as often as it likes. · The order is the order of the calls, a base's options and commands before its subclass's. · The settings are those of a block and behave as they do there (#111's plan, §5.5). The commands of a group take its visibility where they state none, its access combines with theirs, and its help is its own. · A fault of the definition throws nothing while a class is …",
              "hash": "0d238d7a7246"
            }
          },
          {
            "text": "Everything optional goes through `settings`, which are the settings of a builder's block.",
            "ref": "plan.md#53-what-a-subclass-states-and-where",
            "excerpt": {
              "ref": "plan.md#53-what-a-subclass-states-and-where",
              "heading": "5.3 What a subclass states, and where",
              "paragraph": "`add` and `settings` are `protected` and `final`, and write into the base alone, which Kotlin completes before it sets the first property of a subclass. A subclass calls them in a property or in an `init` block, as often as it likes. · The order is the order of the calls, a base's options and commands before its subclass's. · The settings are those of a block and behave as they do there (#111's plan, §5.5). The commands of a group take its visibility where they state none, its access combines with theirs, and its help is its own. · A fault of the definition throws nothing while a class is …",
              "hash": "0d238d7a7246"
            }
          },
          {
            "text": "Of a group's settings its commands take the visibility alone as a default.",
            "ref": "plan.md#53-what-a-subclass-states-and-where",
            "excerpt": {
              "ref": "plan.md#53-what-a-subclass-states-and-where",
              "heading": "5.3 What a subclass states, and where",
              "paragraph": "`add` and `settings` are `protected` and `final`, and write into the base alone, which Kotlin completes before it sets the first property of a subclass. A subclass calls them in a property or in an `init` block, as often as it likes. · The order is the order of the calls, a base's options and commands before its subclass's. · The settings are those of a block and behave as they do there (#111's plan, §5.5). The commands of a group take its visibility where they state none, its access combines with theirs, and its help is its own. · A fault of the definition throws nothing while a class is …",
              "hash": "0d238d7a7246"
            }
          },
          {
            "text": "An acknowledgement is a leaf's alone, so the settings of a group have none.",
            "ref": "plan.md#53-what-a-subclass-states-and-where",
            "excerpt": {
              "ref": "plan.md#53-what-a-subclass-states-and-where",
              "heading": "5.3 What a subclass states, and where",
              "paragraph": "`add` and `settings` are `protected` and `final`, and write into the base alone, which Kotlin completes before it sets the first property of a subclass. A subclass calls them in a property or in an `init` block, as often as it likes. · The order is the order of the calls, a base's options and commands before its subclass's. · The settings are those of a block and behave as they do there (#111's plan, §5.5). The commands of a group take its visibility where they state none, its access combines with theirs, and its help is its own. · A fault of the definition throws nothing while a class is …",
              "hash": "0d238d7a7246"
            }
          }
        ],
        "defense": "`add` and `settings` write into the base alone, which Kotlin completes before it sets the first property of a subclass, so a subclass can call them from its first line on. The option that `add` returns keeps its type, so a leaf declares an option once and its handler reads the value by it. A class behaves here as a block does: a fault throws nothing while the class is constructed, and is a violation when the tree is built.",
        "steps": [
          {
            "id": "s1.bases",
            "what": "Give the three bases `add` and `settings`, protected and final.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/GroupCommand.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafCommand.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-commanddefinitionleafcommandkt"
          },
          {
            "id": "s1.tests",
            "what": "Test the order of what a base and its subclass add, what `add` returns, and a faulty option.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/LeafCommandTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/GroupCommandTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#leafcommandtest-6-cases-s1"
          }
        ],
        "tests": [
          "component — `LeafCommandTest` (new, 5 cases, shared): the options in order, a base's before its subclass's, the key that `add` returns, and a faulty option as a violation of the command",
          "component — `GroupCommandTest` (new, 5 cases, shared): the commands in order, a base's before its subclass's"
        ],
        "risks": [
          "A property that is read above its declaration, through a function, has no value yet: a command read so gives a `NullPointerException` out of the constructor",
          "One thread at a time writes a command: declarations made from several threads can be lost or misordered"
        ],
        "source": "plan.md §2.4, §3, §5.3, §6.2, §6.3, §8.3",
        "link": "plan.md#53-what-a-subclass-states-and-where"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The constructors of the three bases were built to take the name and the description, and nothing else.",
            "state": "as-planned"
          },
          {
            "text": "`add` was built on each base: a group takes any number of parts, and a leaf takes an option and returns it with its own type.",
            "state": "as-planned"
          },
          {
            "text": "`settings` was built on each base and gives out the settings that a block writes to.",
            "state": "as-planned"
          },
          {
            "text": "The commands of a group were given its visibility where they state none. Its access is combined with theirs, and its help stays its own.",
            "state": "as-planned"
          },
          {
            "text": "The settings of a group were left without an acknowledgement. Those of a leaf have one.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "the-handler",
      "group": "Code",
      "name": "The one handler a leaf overrides",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "A command written as a class has no handler that is given its invocation. The old one receives a list of words, and reads the server, the member, the channel and the reply from fields of the command, which two calls at once share.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:269` — the old handler takes an array of words and is not `suspend`",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:64` — the first of the invocation's fields on the command itself",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafScope.kt:42` — the builder's handler, which gets the invocation's own context"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#faults"
      },
      "options": [
        {
          "id": "abstract-suspend-with-a-parameter",
          "name": "One abstract `suspend` handler that takes the context as a parameter",
          "verdict": "accepted",
          "why": "It is the only member a subclass overrides. A constructor cannot call a `suspend` function, so the compiler keeps the base from calling it early, and the context carries everything of one invocation.",
          "signature": "protected abstract suspend fun handle(context: CommandContext)",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes"
        },
        {
          "id": "member-extension",
          "name": "A handler with the context as its receiver",
          "verdict": "declined",
          "why": "It puts two implicit receivers in the body, and a marker that both carried would hide the class's own options there.",
          "signature": "protected abstract suspend fun CommandContext.handle()",
          "source": "../research/open-command-classes-in-kotlin.md F5",
          "link": "../research/open-command-classes-in-kotlin.md#f5-the-handler-parameter-not-member-extension"
        },
        {
          "id": "handler-object-per-invocation",
          "name": "A handler object made anew for each invocation",
          "verdict": "declined",
          "why": "It helps only where the library controls how the object is made. A definition and a context give the same with less surface.",
          "source": "../research/open-command-classes-in-kotlin.md F8",
          "link": "../research/open-command-classes-in-kotlin.md#f8-keeping-invocation-data-off-the-shared-object"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A leaf overrides one function, `protected abstract suspend fun handle(context)`.",
            "ref": "plan.md#54-the-handler",
            "excerpt": {
              "ref": "plan.md#54-the-handler",
              "heading": "5.4 The handler",
              "paragraph": "`protected abstract suspend fun handle(context: CommandContext)` is the one member a subclass writes. The context is a parameter, so inside the function `this` is the command, and its options and collaborators need no label. · Nothing calls it too early. A constructor cannot call a `suspend` function. What the class stores while it is constructed is the function `{ handle(this) }`, and its own declaration is the only thing that holds it. · One instance handles every invocation, and several can run at once. What belongs to one invocation stays in its context and in local variables. The …",
              "hash": "b05614c98853"
            }
          },
          {
            "text": "The context is a parameter and not a receiver, so inside the handler `this` is the command.",
            "ref": "plan.md#54-the-handler",
            "excerpt": {
              "ref": "plan.md#54-the-handler",
              "heading": "5.4 The handler",
              "paragraph": "`protected abstract suspend fun handle(context: CommandContext)` is the one member a subclass writes. The context is a parameter, so inside the function `this` is the command, and its options and collaborators need no label. · Nothing calls it too early. A constructor cannot call a `suspend` function. What the class stores while it is constructed is the function `{ handle(this) }`, and its own declaration is the only thing that holds it. · One instance handles every invocation, and several can run at once. What belongs to one invocation stays in its context and in local variables. The …",
              "hash": "b05614c98853"
            }
          },
          {
            "text": "One instance handles every invocation, and several can run at once.",
            "ref": "plan.md#54-the-handler",
            "excerpt": {
              "ref": "plan.md#54-the-handler",
              "heading": "5.4 The handler",
              "paragraph": "`protected abstract suspend fun handle(context: CommandContext)` is the one member a subclass writes. The context is a parameter, so inside the function `this` is the command, and its options and collaborators need no label. · Nothing calls it too early. A constructor cannot call a `suspend` function. What the class stores while it is constructed is the function `{ handle(this) }`, and its own declaration is the only thing that holds it. · One instance handles every invocation, and several can run at once. What belongs to one invocation stays in its context and in local variables. The …",
              "hash": "b05614c98853"
            }
          }
        ],
        "defense": "What a class stores while it is constructed is a function that calls `handle`, and nothing can run it before the tree is built. With the context as a parameter, the options and the collaborators of the class need no label in the handler. What belongs to one invocation stays in its context and in local variables, so several invocations can run at once.",
        "steps": [
          {
            "id": "s1.bases",
            "what": "Give `LeafCommand` and `GuildLeafCommand` their one abstract function, `handle`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafCommand.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-commanddefinitionleafcommandkt"
          },
          {
            "id": "s1.tests",
            "what": "Test one instance over several invocations, and that what a handler throws passes through.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/LeafCommandTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#leafcommandtest-6-cases-s1"
          }
        ],
        "tests": [
          "component — `LeafCommandTest` (new, 5 cases, shared): one instance reads the options of each invocation, and an exception passes through",
          "component — `DefinitionStylesTest` (new, 10 cases, shared): handlers of both styles, compared by running them, in servers alone too"
        ],
        "risks": [
          "A `var` in a subclass is shared by every invocation: the KDoc states the rule and nothing reports it. #122 tests overlapping invocations",
          "Nothing calls a handler outside the tests until #120"
        ],
        "source": "plan.md §5.4, §6.3, §8.3, §9",
        "link": "plan.md#54-the-handler"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`handle` was built as the one abstract function of both leaf classes, protected and suspending.",
            "state": "as-planned"
          },
          {
            "text": "The context was made a parameter. `LeafCommand` hands over a `CommandContext`, and `GuildLeafCommand` a `GuildCommandContext`, which names the server.",
            "state": "as-planned"
          },
          {
            "text": "The class was built to store one function that calls `handle`, so one instance serves every invocation. The KDoc tells a subclass to keep nothing of an invocation in a property.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`LeafCommandTest` has 6 cases, not 5: a cancellation passes through the handler.",
            "why": "The plan states that what a handler throws passes through, cancellation included, and no planned case showed the cancellation.",
            "ref": "71496f3",
            "when": "Correction, answering Quality Review 1"
          }
        ]
      }
    },
    {
      "id": "function-command",
      "group": "Code",
      "name": "`FunctionCommand`, the command made from one function",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing makes a command object from a function. The old `MethodCommand` does, with a function that gets words and no context, a parent it must be given, and defaults that give it a meaningless name and description.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/MethodCommand.kt:6` — the function takes an array of words",
          "`legacy/src/main/kotlin/bottools/commands/MethodCommand.kt:7` — the name defaults to the function's `toString()`",
          "`legacy/src/main/kotlin/bottools/commands/MethodCommand.kt:9` — the parent is a constructor argument"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.2",
        "link": "../research/old-archetypes-and-blast-radius.md#methodcommand-cmethodcommandkt5"
      },
      "options": [
        {
          "id": "final-class-over-a-function",
          "name": "A final class whose name, description, options and function are constructor arguments",
          "verdict": "accepted",
          "why": "Nobody extends it, so it can gain parameters freely.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes"
        },
        {
          "id": "the-name-method-command",
          "name": "The old name, `MethodCommand`",
          "verdict": "declined",
          "why": "It takes a function, and \"method\" is not Kotlin's word for one.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "settings-on-a-function-command",
          "name": "Settings on a `FunctionCommand`, and one that runs in servers alone",
          "verdict": "declined",
          "why": "`LeafCommand`, `GuildLeafCommand` and the builder have both. A further constructor can bring them later without a break.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`FunctionCommand` takes its options and its function as constructor arguments.",
            "ref": "plan.md#55-the-command-made-from-one-function",
            "excerpt": {
              "ref": "plan.md#55-the-command-made-from-one-function",
              "heading": "5.5 The command made from one function",
              "paragraph": "The handler is a lambda behind the parentheses, or a reference given by name: `handler = ::show`. It fits a function that takes a `CommandContext` as its parameter or as its receiver. · The options stand in the order they are given. The handler reads each by its key, so the key is held outside the command, as a property of the class that adds it or at the top level. · It runs in servers and in direct messages, and states no settings. A command that needs either has the other classes and the builder (§4). · It is `final`, so it is no part of the closed set and can gain a further constructor.",
              "hash": "98d9118f05f5"
            }
          },
          {
            "text": "It has no settings and no form for servers alone, which the leaf classes and the builder have.",
            "ref": "plan.md#55-the-command-made-from-one-function",
            "excerpt": {
              "ref": "plan.md#55-the-command-made-from-one-function",
              "heading": "5.5 The command made from one function",
              "paragraph": "The handler is a lambda behind the parentheses, or a reference given by name: `handler = ::show`. It fits a function that takes a `CommandContext` as its parameter or as its receiver. · The options stand in the order they are given. The handler reads each by its key, so the key is held outside the command, as a property of the class that adds it or at the top level. · It runs in servers and in direct messages, and states no settings. A command that needs either has the other classes and the builder (§4). · It is `final`, so it is no part of the closed set and can gain a further constructor.",
              "hash": "98d9118f05f5"
            }
          },
          {
            "text": "It is final, so it can gain a further constructor.",
            "ref": "plan.md#55-the-command-made-from-one-function",
            "excerpt": {
              "ref": "plan.md#55-the-command-made-from-one-function",
              "heading": "5.5 The command made from one function",
              "paragraph": "The handler is a lambda behind the parentheses, or a reference given by name: `handler = ::show`. It fits a function that takes a `CommandContext` as its parameter or as its receiver. · The options stand in the order they are given. The handler reads each by its key, so the key is held outside the command, as a property of the class that adds it or at the top level. · It runs in servers and in direct messages, and states no settings. A command that needs either has the other classes and the builder (§4). · It is `final`, so it is no part of the closed set and can gain a further constructor.",
              "hash": "98d9118f05f5"
            }
          }
        ],
        "defense": "The smallest command is a name, a description and a function, so this class takes just those and its options. The function is a lambda, or a reference to a member, an extension or a top-level function that takes a `CommandContext`. A command that needs more is written on a leaf class or in the builder.",
        "steps": [
          {
            "id": "s1.function",
            "what": "Add `FunctionCommand`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/FunctionCommand.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-commanddefinitionfunctioncommandkt"
          },
          {
            "id": "s1.tests",
            "what": "Test the four kinds of function it can be made from.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/FunctionCommandTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#functioncommandtest-2-cases-s1"
          }
        ],
        "tests": [
          "component — `FunctionCommandTest` (new, 1 case): a lambda, a member, an extension and a top-level function"
        ],
        "risks": [
          "The handler reads an option by its key, so the key has to be held outside the command, in the class that adds it or at the top level"
        ],
        "source": "plan.md §4, §5.5, §6.4, §8.3",
        "link": "plan.md#55-the-command-made-from-one-function"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`FunctionCommand` was built with the name, the description, any number of options and the function as constructor arguments.",
            "state": "as-planned"
          },
          {
            "text": "It was built without settings, and for servers and direct messages alike.",
            "state": "as-planned"
          },
          {
            "text": "It was made final.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`FunctionCommandTest` has 2 cases, not 1: an option given twice is a violation of the definition.",
            "why": "The plan states it, and no planned case showed it.",
            "ref": "71496f3",
            "when": "Correction, answering Quality Review 1"
          }
        ]
      }
    },
    {
      "id": "class-as-a-part",
      "group": "Code",
      "name": "A class as a part over the one description",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "The builder's scope is the only writer of a definition, and no class holds a piece of it. The records a class would write to are there and `internal`, and the seal that refuses a late write is made for a whole tree or for one mount of a part.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt:74` — the record of a group, which only a scope's block writes to",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt:98` — the record of a leaf",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Expansion.kt:77` — a part declares into a scope of its own, sealed two lines below",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Seal.kt:42` — a seal that can be closed twice"
        ],
        "source": "../architecture.md §7.2",
        "link": "../architecture.md#72-definitions"
      },
      "options": [
        {
          "id": "writes-the-one-description",
          "name": "A command class as a `CommandPart` that holds a piece of the description and writes it through the builder's functions",
          "verdict": "accepted",
          "why": "The class style is the builder with inheritance on top, and has no capability the scope lacks. A builder block mounts a class and a class mounts a builder-made part, both with `add`. After the freeze, `add` and `settings` throw.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes"
        },
        {
          "id": "a-mirrored-api",
          "name": "Methods of the class that restate the builder's by hand",
          "verdict": "declined",
          "why": "Projects that mirror one API in another lose operations in one of them.",
          "source": "../research/two-definition-styles.md F2",
          "link": "../research/two-definition-styles.md#f2-where-two-styles-drifted-apart-practice-several-independent-instances"
        },
        {
          "id": "a-check-of-its-own",
          "name": "A check when a command object is constructed, or when it is added",
          "verdict": "declined",
          "why": "The subclass is not finished at the first, and a duplicate that another plugin adds later cannot be seen at the second. A faulty class is a violation at the freeze.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "the-instance-in-the-tree",
          "name": "The command object kept on its node in the tree",
          "verdict": "declined",
          "why": "Code that reads the tree could then depend on which style wrote a command. The object lives on only inside its leaf's function.",
          "source": "../research/two-definition-styles.md F3",
          "link": "../research/two-definition-styles.md#f3-what-the-finished-model-keeps-of-a-class-practice-the-projects-divide"
        },
        {
          "id": "equality-on-a-command",
          "name": "`equals`, `hashCode` and `toString` on a command",
          "verdict": "declined",
          "why": "Two instances are two commands, and the tree says what stands where.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every command class is a `CommandPart`, mounted wherever a part is, any number of times.",
            "ref": "plan.md#56-a-command-as-a-part-and-the-freeze",
            "excerpt": {
              "ref": "plan.md#56-a-command-as-a-part-and-the-freeze",
              "heading": "5.6 A command as a part, and the freeze",
              "paragraph": "The root implements `CommandPart.declare` once for every class. Its receiver tells which of two things it does:",
              "hash": "a23b656d876e"
            }
          },
          {
            "text": "The freeze records a class's declaration and then closes it, so a command in a built tree takes nothing more.",
            "ref": "plan.md#56-a-command-as-a-part-and-the-freeze",
            "excerpt": {
              "ref": "plan.md#56-a-command-as-a-part-and-the-freeze",
              "heading": "5.6 A command as a part, and the freeze",
              "paragraph": "The root implements `CommandPart.declare` once for every class. Its receiver tells which of two things it does:",
              "hash": "a23b656d876e"
            }
          },
          {
            "text": "One internal function, `record`, is all that the landed scope record gains.",
            "ref": "plan.md#65-the-landed-files-of-commanddefinition",
            "excerpt": {
              "ref": "plan.md#65-the-landed-files-of-commanddefinition",
              "heading": "6.5 The landed files of `command.definition`",
              "paragraph": "`Declarations.kt`: `ScopeRecord` gains one function, after `add` (line 60). The KDoc of `GroupDeclaration` (line 69) and of `LeafDeclaration` (line 93) changes as §7 says.",
              "hash": "180849e6eb35"
            }
          }
        ],
        "defense": "The root implements the one function of a part once, for every class. When the tree is built it records what the class declared and then closes it, and in a builder's block it mounts the command as `add` does. It records first and closes second, so a command that a finished scope refuses stays open. Each place reads the same declaration and gets nodes of its own, with the path and the plugin of that place.",
        "steps": [
          {
            "id": "s1.root",
            "what": "Add `declare` on `Command`, and `record` on `ScopeRecord`; the KDoc of a part and of `add` names the classes.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Command.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandPart.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandScope.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-the-landed-files-of-commanddefinition"
          },
          {
            "id": "s1.tests",
            "what": "Test where one instance can stand, how it mounts itself, and what it refuses once a tree holds it.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#commandtest-8-cases-s1"
          }
        ],
        "tests": [
          "component — `CommandTest` (new, 7 cases): one instance under two groups, in two trees and from two plugins, `declare` in a block and in a part, and writes before and after the freeze"
        ],
        "risks": [
          "A Kotlin `object` as a command is closed by the first tree that holds it, and later trees read the same declaration",
          "A refused definition closes the commands it read too; one that stands too deep to be read stays open",
          "One instance added twice in the same scope is a name declared twice, which the freeze refuses"
        ],
        "source": "plan.md §4, §5.6, §6.1, §6.5, §8.3, §9",
        "link": "plan.md#56-a-command-as-a-part-and-the-freeze"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The root was built as a `CommandPart`, so `add` mounts any of the five classes, in as many places as it is added to.",
            "state": "as-planned"
          },
          {
            "text": "The freeze was made to record the declaration first and then to close the class's own seal. A later write throws, from any thread.",
            "state": "as-planned"
          },
          {
            "text": "`record` was added to `ScopeRecord`, and nothing else in the landed code but KDoc.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`CommandTest` has 8 cases, not 7: a server-only leaf takes options and settings until a tree holds it, and none after.",
            "why": "The planned cases showed this for a leaf and for a group, and not for a `GuildLeafCommand`.",
            "ref": "71496f3",
            "when": "Correction, answering Quality Review 1"
          },
          {
            "what": "`CommandDefinitionNonFunctionalTest` has two cases more, which the plan left out: a write to a command that a tree holds is refused from every other thread, and trees built by many threads can hold one command.",
            "why": "The plan states both, and no planned case showed either.",
            "ref": "71496f3",
            "when": "Correction, answering Quality Review 1"
          },
          {
            "what": "The KDoc of the classes says more than the plan's. `Command` and `add` say that a definition closes the commands it read when it is refused too, but for a command that a fault of depth cut off, and each class says that a fault throws nothing while it is constructed.",
            "why": "A consumer reads the API reference without the plan. Each addition is a behaviour that the plan states, or follows from one.",
            "when": "Document, reconciling the documentation",
            "ref": "aa50937",
            "link": "final-implementation.md#the-kdoc-of-the-classes-says-more"
          }
        ]
      }
    },
    {
      "id": "closed-member-set",
      "group": "Code",
      "name": "The closed member set of the open classes, and their tier",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "No class of the command model can be extended yet, so no rule holds for one. A member added to an open class after its release can stop a consumer's subclass compiling, stop it loading, or be overridden by accident without a word from the compiler.",
        "evidence": [
          "`../research/open-command-classes-in-kotlin.md:116` — what each kind of later addition does to a subclass",
          "`../architecture.md:768` — the members each open class may have",
          "`../architecture.md:2006` — the risk, for every command a consumer writes as a class"
        ],
        "source": "../architecture.md §7.3",
        "link": "../architecture.md#73-the-open-command-classes"
      },
      "options": [
        {
          "id": "abstract-and-closed-at-release",
          "name": "Plainly abstract classes at Stable Core, each with a member set that closes at `1.0.0`",
          "verdict": "accepted",
          "why": "Defining commands is what the library is for. Later growth goes onto the settings, into factories and into extensions. The tier rests on the library's own plugins (#11 to #15) being written on the classes before `1.0.0`.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "experimental-until-built-on",
          "name": "The classes Experimental until a consumer has built on them",
          "verdict": "declined",
          "why": "An opt-in would sit on every command written as a class until the classes graduate.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "opt-in-for-subclassing",
          "name": "An opt-in for subclassing the classes",
          "verdict": "declined",
          "why": "It would sit on every command a consumer writes, to warn of a risk the closed member set removes.",
          "wins": "a base class that has to gain abstract members after `1.0.0`",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The members of the open classes are `name`, `description`, `declare`, `add`, `settings` and `handle`, a set that is closed at `1.0.0`.",
            "ref": "plan.md#57-the-closed-member-set-and-its-guard",
            "excerpt": {
              "ref": "plan.md#57-the-closed-member-set-and-its-guard",
              "heading": "5.7 The closed member set and its guard",
              "paragraph": "The set is closed at `1.0.0` and held from now on. A member added later can break a subclass that is already compiled, or change it silently (§2.4). The KDoc of each base lists the names, which a subclass cannot give to members of its own. · What commands gain goes elsewhere: a setting onto `NodeSettings` or `LeafSettings`, which a consumer implements only with an opt-in, and anything else into a top-level function or an extension. `internal` members can still be added, because their names are mangled. · `apiCheck` does not hold the set. It compares the dump with the code, and `apiDump` …",
              "hash": "905b52a43fa3"
            }
          },
          {
            "text": "What commands gain later goes onto the settings, into a top-level function or into an extension.",
            "ref": "plan.md#57-the-closed-member-set-and-its-guard",
            "excerpt": {
              "ref": "plan.md#57-the-closed-member-set-and-its-guard",
              "heading": "5.7 The closed member set and its guard",
              "paragraph": "The set is closed at `1.0.0` and held from now on. A member added later can break a subclass that is already compiled, or change it silently (§2.4). The KDoc of each base lists the names, which a subclass cannot give to members of its own. · What commands gain goes elsewhere: a setting onto `NodeSettings` or `LeafSettings`, which a consumer implements only with an opt-in, and anything else into a top-level function or an extension. `internal` members can still be added, because their names are mangled. · `apiCheck` does not hold the set. It compares the dump with the code, and `apiDump` …",
              "hash": "905b52a43fa3"
            }
          },
          {
            "text": "The five classes are Stable Core, and extending one needs no opt-in.",
            "ref": "plan.md#511-tiers-and-linkage",
            "excerpt": {
              "ref": "plan.md#511-tiers-and-linkage",
              "heading": "5.11 Tiers and linkage",
              "paragraph": "The five classes are Stable Core and carry no marker of a tier (phase design §15, 1, 2 and 5). · The bases are plainly `abstract`, with no opt-in to extend them. The closed member set removes the risk that one would warn of. · A subclass is compiled in another module, and core calls its `handle`. `CommandClassesLinkageTest` writes such classes in `bottools-data-sqlite`, over the three bases and over one of its own whose `handle` is final, and builds a tree of them. None of their handlers runs there, because a leaf gives its handler to core alone. Core's component tests make the same call on …",
              "hash": "5f6aaaa45635"
            }
          }
        ],
        "defense": "A member added to a released base can break a subclass that is already compiled, or change without a word which function it calls. So the six members are all a base will ever have, and growth goes where it breaks no one: a setting, a top-level function or an extension. That removes the risk an opt-in would warn of, so extending a class needs none.",
        "steps": [
          {
            "id": "s1.bases",
            "what": "State the closed set in the KDoc of the three bases, with the names a subclass cannot give to its own members.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/GroupCommand.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafCommand.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "id": "s1.tests",
            "what": "Test that none of the five classes carries an opt-in or the builder's marker.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionSurfaceTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#definitionsurfacetest-one-case-more-s1"
          },
          {
            "id": "s3.guard",
            "what": "Hold the set by a test over the ABI dump.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/OpenCommandClassesGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#82-gating-set"
          }
        ],
        "tests": [
          "component — `DefinitionSurfaceTest` (amended, one case more): no opt-in and no marker on the five classes, read from the class files",
          "gating — `OpenCommandClassesGatingTest` (new, 1 case, shared): the members of the open classes"
        ],
        "risks": [
          "That six members are enough for the bases of #124, #125, #127, #8 and #10 is an assumption until those are written; the set can still gain one before `1.0.0`",
          "The bases of later units and of other modules each need a guard of their own"
        ],
        "source": "plan.md §2.4, §3, §5.7, §5.11, §7, §8.2, §8.3",
        "link": "plan.md#57-the-closed-member-set-and-its-guard"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The open classes were built with those six members and no other. The KDoc of each base lists its own and says that later releases add none.",
            "state": "as-planned"
          },
          {
            "text": "The contributing guide was given the rule: what commands gain goes onto the settings, into a top-level function or into an extension.",
            "state": "as-planned"
          },
          {
            "text": "The five classes were built with no marker of a tier. A test shows that extending one needs no opt-in.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "declaration-order-rule",
      "group": "Code",
      "name": "detekt's `PropertyUsedBeforeDeclaration`",
      "system": "command-model",
      "where": "`config/detekt/detekt.yml`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the build reports a property that is reached through a function above its declaration. Kotlin runs a class's initialisers in textual order, so an `init` block that reaches a property declared below it reads an unfilled field. A command class makes its calls in exactly those places.",
        "evidence": [
          "`config/detekt/detekt.yml:2` — the rules this build switches on, this one not among them",
          "`../research/open-command-classes-in-kotlin.md:71` — the rule finds this fault, is off by default and needs type resolution",
          "`../architecture.md:755` — what a subclass must not do from an `init` block"
        ],
        "source": "../research/open-command-classes-in-kotlin.md F2",
        "link": "../research/open-command-classes-in-kotlin.md#f2-initialisation-order-and-what-checks-it-consensus-the-tool-survey-is-practice"
      },
      "options": [
        {
          "id": "rule-on-for-own-commands",
          "name": "The rule switched on for the library's own commands, and the order stated in the KDoc of the bases",
          "verdict": "accepted",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes",
          "why": "detekt limits a rule by the path of a file and cannot tell a command from another class, so the plan switches the rule on for every source of every module. A command is then checked wherever it is written."
        },
        {
          "id": "trust-compiler-or-ide",
          "name": "Reliance on the compiler or the IDE to report it",
          "verdict": "declined",
          "why": "The compiler reports only a direct read of a property that is not set yet, and a consumer's IDE cannot be counted on to warn.",
          "source": "../research/open-command-classes-in-kotlin.md F2",
          "link": "../research/open-command-classes-in-kotlin.md#f2-initialisation-order-and-what-checks-it-consensus-the-tool-survey-is-practice"
        },
        {
          "id": "rule-for-a-var",
          "name": "A lint rule against a `var` that keeps an invocation's data on a command",
          "verdict": "declined",
          "why": "A rule of this repository does not run on a consumer's code. The context carries that data, and the KDoc says so.",
          "source": "../research/open-command-classes-in-kotlin.md F8",
          "link": "../research/open-command-classes-in-kotlin.md#f8-keeping-invocation-data-off-the-shared-object"
        },
        {
          "id": "folders-that-hold-commands",
          "name": "The rule for the folders that hold commands alone",
          "verdict": "declined",
          "why": "It needs a list of folders, to which each plugin's is added as it comes. A folder missing from the list is not checked, and nothing reports it.",
          "wins": "no other code is touched, and `StoredText.kt` stays as it is",
          "source": "plan.md §5.9",
          "link": "plan.md#59-the-order-of-declarations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "detekt's `PropertyUsedBeforeDeclaration` is on for every source of every module.",
            "ref": "plan.md#59-the-order-of-declarations",
            "excerpt": {
              "ref": "plan.md#59-the-order-of-declarations",
              "heading": "5.9 The order of declarations",
              "paragraph": "Kotlin sets the properties of a class from top to bottom, and the compiler refuses only a direct read of one that is further down (§2.4). detekt's `PropertyUsedBeforeDeclaration` reports the others. detekt limits a rule by the path of a file and cannot tell a command from another class, so the rule is switched on for every source of every module, tests and test fixtures included. A command is then checked wherever it is written, those of the plugins (#11 to #15) included, and there is no list of folders to keep.",
              "hash": "382830e015fb"
            }
          },
          {
            "text": "The one place it reports, a private property of `StoredText.kt`, moves above its reader.",
            "ref": "plan.md#66-storagestoredtextkt",
            "excerpt": {
              "ref": "plan.md#66-storagestoredtextkt",
              "heading": "6.6 `storage/StoredText.kt`",
              "paragraph": "The private `SURROGATES` with its comment (lines 67 and 68) moves up, to stand after `ORDER` (lines 26 and 27). Nothing else changes.",
              "hash": "6d7b0ef4b21b"
            }
          }
        ],
        "defense": "The compiler refuses a direct read of a property that stands further down, and this rule reports the reads that go through a function or a lambda. Switched on everywhere, it leaves no list of folders to keep, and it covers the plugins (#11 to #15) from their first command. The price is that all other code follows it too, and today that moves one private property.",
        "steps": [
          {
            "id": "s4.order",
            "what": "Move the private `SURROGATES` above the function that reads it.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-storagestoredtextkt"
          },
          {
            "id": "s4.rule",
            "what": "Switch the rule on in the detekt configuration, and in the copy that the sample projects take.",
            "files": [
              "config/detekt/detekt.yml",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt"
            ],
            "check": "`./gradlew detektMain detektTest detektTestFixtures`",
            "link": "plan.md#68-the-detekt-configuration-and-its-copy"
          },
          {
            "id": "s4.tests",
            "what": "Test the configuration, and a build that breaks the rule.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektPropertyUsedBeforeDeclarationIntegrationTest.kt"
            ],
            "check": "`./gradlew -p build-logic test integrationTest`",
            "link": "plan.md#85-the-sets-of-build-logic"
          }
        ],
        "tests": [
          "gating — `RootScriptsAgreementGatingTest` (amended, one case more): the rule is on, for every source",
          "integration — `DetektPropertyUsedBeforeDeclarationIntegrationTest` (new, 5 cases): a property read above its declaration fails `check`, naming the rule, and one declared above its reader is not reported"
        ],
        "risks": [
          "The rule does not reach a consumer's build: there the KDoc of the bases states the order",
          "It needs type resolution, so the plain `detekt` task leaves it out",
          "detekt is an alpha release, and a later one may report more or less with this rule"
        ],
        "source": "plan.md §3, §5.9, §6.6, §6.8, §8.5, §9",
        "link": "plan.md#59-the-order-of-declarations"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The rule was switched on in `config/detekt/detekt.yml` with no path left out, and in the copy that the sample builds use.",
            "state": "as-planned"
          },
          {
            "text": "`SURROGATES` in `StoredText.kt` was moved above the function that reads it.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "protected-members-in-the-reference",
      "group": "Code",
      "name": "The protected members in the API reference",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic`: `bottools.published-library.gradle.kts`",
      "gap": {
        "kind": "missing",
        "summary": "The API reference leaves out what a subclass uses. Dokka documents public declarations unless it is told otherwise, and nothing in the build tells it. A base is used through `add`, `settings` and `handle`, which are protected, so its page would show its constructor, `name`, `description` and `declare` alone.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:25` — the one thing the convention states for the API reference, its footer",
          "`build-logic/build.gradle.kts:17` — the plugins whose types the convention can use, Dokka's not among them"
        ],
        "source": "plan.md §5.10",
        "link": "plan.md#510-the-api-reference"
      },
      "options": [
        {
          "id": "every-module-by-the-convention",
          "name": "Every module, through the convention of `build-logic`",
          "verdict": "accepted",
          "why": "A base that a later unit adds in another module (#8, #10) shows its protected members with no step of its own. From then on a protected declaration needs its KDoc in every module, as a public one does.",
          "source": "plan.md §5.10",
          "link": "plan.md#510-the-api-reference"
        },
        {
          "id": "core-alone",
          "name": "`bottools-core` alone, in its build script",
          "verdict": "declined",
          "why": "Each other module that gets a base would repeat the block. `bottools-core` gains the same pages either way.",
          "source": "plan.md §5.10",
          "link": "plan.md#510-the-api-reference"
        },
        {
          "id": "not-in-this-change",
          "name": "Not in this change",
          "verdict": "declined",
          "why": "Until another change added it, the pages of the bases would leave out how a subclass states its options and writes its handler.",
          "source": "plan.md §5.10",
          "link": "plan.md#510-the-api-reference"
        },
        {
          "id": "the-frameworks-block",
          "name": "The `apiDocs { }` block of the build framework",
          "verdict": "declined",
          "why": "It has no setting for this, neither in the version this build uses nor in its newest release. Dokka's own block takes its place until the framework offers one.",
          "source": "plan.md §5.10, §12",
          "link": "plan.md#510-the-api-reference"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The convention of `build-logic` tells Dokka to document protected declarations too, in every module.",
            "ref": "plan.md#510-the-api-reference",
            "excerpt": {
              "ref": "plan.md#510-the-api-reference",
              "heading": "5.10 The API reference",
              "paragraph": "Dokka documents public declarations unless it is told otherwise. A base is used through `add`, `settings` and `handle`, which are `protected`, so its page would show its constructor, `name`, `description` and `declare` alone.",
              "hash": "c61f615d29f7"
            }
          },
          {
            "text": "A protected declaration needs its KDoc, as a public one does.",
            "ref": "plan.md#510-the-api-reference",
            "excerpt": {
              "ref": "plan.md#510-the-api-reference",
              "heading": "5.10 The API reference",
              "paragraph": "Dokka documents public declarations unless it is told otherwise. A base is used through `add`, `settings` and `handle`, which are `protected`, so its page would show its constructor, `name`, `description` and `declare` alone.",
              "hash": "c61f615d29f7"
            }
          },
          {
            "text": "It is written in Dokka's own block, whose types come with the marker artifact of Dokka's plugin.",
            "ref": "plan.md#69-the-convention-of-build-logic",
            "excerpt": {
              "ref": "plan.md#69-the-convention-of-build-logic",
              "heading": "6.9 The convention of `build-logic`",
              "paragraph": "`build-logic/build.gradle.kts`, in `dependencies`: the comment names both plugins, and the marker of Dokka comes before that of the Maven publish plugin.",
              "hash": "3c7a9ac97f06"
            }
          }
        ],
        "defense": "A class that is made to be extended is read through its protected members, so a reference without them describes half of it. The setting stands where every module gets it, and today `bottools-core` alone has such members. Its reference gains 14 pages: eight for the new classes and six for what is protected already.",
        "steps": [
          {
            "id": "s5.convention",
            "what": "Tell Dokka to document public and protected declarations, and add the marker artifact of its plugin.",
            "files": [
              "build-logic/build.gradle.kts",
              "build-logic/src/main/kotlin/bottools.published-library.gradle.kts"
            ],
            "check": "`./gradlew dokkaGeneratePublicationHtml`",
            "link": "plan.md#69-the-convention-of-build-logic"
          },
          {
            "id": "s5.test",
            "what": "Test that an aggregated reference holds the page of a protected member.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt"
            ],
            "check": "`./gradlew -p build-logic e2eTest --tests '*DokkaAggregationEndToEndTest'`",
            "link": "plan.md#85-the-sets-of-build-logic"
          }
        ],
        "tests": [
          "end-to-end — `DokkaAggregationEndToEndTest` (amended, one case more): the aggregate holds the page of a protected member"
        ],
        "risks": [
          "An undocumented protected declaration fails the build in every module from now on",
          "How the pages read is not tested"
        ],
        "source": "plan.md §5.10, §6.9, §7, §8.5, §8.7",
        "link": "plan.md#510-the-api-reference"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The convention was set to document public and protected declarations in every source set of every module. A case of `DokkaAggregationEndToEndTest` looks for the page of a protected member.",
            "state": "as-planned"
          },
          {
            "text": "Each protected member of the command classes was given its KDoc.",
            "state": "as-planned"
          },
          {
            "text": "The setting was written in the `dokka` block of the convention, and the marker artifact of Dokka's plugin joined the dependencies of `build-logic`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "both-styles-table",
      "group": "Tests",
      "name": "The table that writes each feature both ways",
      "system": "command-model",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "No test compares two ways of writing a command, since there is one. Two public styles drift apart where nothing holds them together: other libraries have features that exist in one of their styles alone.",
        "evidence": [
          "`../research/two-definition-styles.md:61` — where the two styles of other projects drifted apart",
          "`../architecture.md:2010` — the risk, and the table against it",
          "`../architecture.md:1957` — every later unit that adds to both styles adds its row"
        ],
        "source": "../research/two-definition-styles.md F2",
        "link": "../research/two-definition-styles.md#f2-where-two-styles-drifted-apart-practice-several-independent-instances"
      },
      "options": [
        {
          "id": "one-row-a-feature",
          "name": "One table that writes each feature as a class and as a builder block, and compares the declared fields of the nodes",
          "verdict": "accepted",
          "why": "The registration (#113) and the help page (#123) join the comparison with their units.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each feature that both styles can state has a test that writes it both ways and compares every value the nodes show.",
            "ref": "plan.md#58-both-styles-in-step",
            "excerpt": {
              "ref": "plan.md#58-both-styles-in-step",
              "heading": "5.8 Both styles in step",
              "paragraph": "`DefinitionStylesTest` has one test for each feature that both styles can state. A test writes the feature with the builder and as a class, builds a tree of each, and compares what the nodes show: every public property, whether the command runs in servers alone, and the same for the nodes below.",
              "hash": "2d7b61c39f01"
            }
          },
          {
            "text": "Handlers are compared by running them.",
            "ref": "plan.md#58-both-styles-in-step",
            "excerpt": {
              "ref": "plan.md#58-both-styles-in-step",
              "heading": "5.8 Both styles in step",
              "paragraph": "`DefinitionStylesTest` has one test for each feature that both styles can state. A test writes the feature with the builder and as a class, builds a tree of each, and compares what the nodes show: every public property, whether the command runs in servers alone, and the same for the nodes below.",
              "hash": "2d7b61c39f01"
            }
          },
          {
            "text": "A control test shows that the comparison sees a difference in any one value.",
            "ref": "plan.md#58-both-styles-in-step",
            "excerpt": {
              "ref": "plan.md#58-both-styles-in-step",
              "heading": "5.8 Both styles in step",
              "paragraph": "`DefinitionStylesTest` has one test for each feature that both styles can state. A test writes the feature with the builder and as a class, builds a tree of each, and compares what the nodes show: every public property, whether the command runs in servers alone, and the same for the nodes below.",
              "hash": "2d7b61c39f01"
            }
          }
        ],
        "defense": "Two public ways to write a command stay alike only while something compares them. The test reads the properties of a node by their getters, so one that a later unit adds joins the comparison without a change to the test. A control shows that a difference in any one value is seen, so a test that passes means that the two are the same.",
        "steps": [
          {
            "id": "s2.table",
            "what": "Write each feature with the builder and as a class, and compare what the nodes show.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#definitionstylestest-10-cases-s2"
          },
          {
            "id": "s2.smoke",
            "what": "Add the smoke case of a whole definition written as classes.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#82-gating-set"
          }
        ],
        "tests": [
          "component — `DefinitionStylesTest` (new, 10 cases): seven features compared by their nodes, two by running their handlers, and the control",
          "gating — `CommandDefinitionGatingTest` (amended, one case more): a definition written as classes freezes to its paths, and a handler reads its option"
        ],
        "risks": [
          "A feature that a later unit brings is compared only once that unit adds its test here, and to the control the case that differs in it"
        ],
        "source": "plan.md §5.8, §8.2, §8.3",
        "link": "plan.md#58-both-styles-in-step"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`DefinitionStylesTest` was built with nine features written both ways. Seven of them compare every value the nodes show.",
            "state": "as-planned"
          },
          {
            "text": "The other two run the handlers of both styles and compare what they read, for a server-only command too.",
            "state": "as-planned"
          },
          {
            "text": "The control was built with a difference in each value of a node, and in the order of a group's commands.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The nine cases that compare the styles have names other than the plan's.",
            "why": "Each name now states its claim, that both styles give the same.",
            "ref": "71496f3",
            "when": "Correction, answering Quality Review 1"
          },
          {
            "what": "The case of `CommandDefinitionGatingTest` on a definition written as classes holds a server-only command too, and checks that it alone of the three runs in servers only.",
            "why": "The planned case left `GuildLeafCommand` out of the gating set.",
            "ref": "71496f3",
            "when": "Correction, answering Quality Review 1"
          },
          {
            "what": "The comments of four test classes say more than the plan's: what each class covers, and in `GroupCommandTest` why one property is read above its declaration.",
            "why": "Each now says exactly what its case or its line covers. No case does anything else.",
            "when": "Document, reconciling the documentation",
            "ref": "f31da7d",
            "link": "final-implementation.md#the-comments-of-four-test-classes-say-more"
          }
        ]
      }
    },
    {
      "id": "guard-and-probe",
      "group": "Tests",
      "name": "The guard over the open classes, and the probe of a subclass",
      "system": "command-model",
      "where": "`bottools-core` tests · `bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing tells a harmful addition to an open class from a harmless one, and the rules on construction rest on reading. The ABI check records a member added to an open class like any other line. How a subclass behaves while it is constructed, and what an added member does to a compiled one, has not been run on this toolchain.",
        "evidence": [
          "`../research/open-command-classes-in-kotlin.md:143` — what the ABI check records, and what it does not say",
          "`../research/open-command-classes-in-kotlin.md:7` — no compiler was at hand for the findings",
          "`../architecture.md:261` — the assumption, which this unit's probe settles"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-guard-and-probe",
          "name": "A test over the open classes' blocks of the ABI dump, and a probe of a subclass under construction and of an added member's effect on a compiled one",
          "verdict": "accepted",
          "why": "The rule on the member set is adjusted to what the probe shows, before anything is released.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "abi-check-alone",
          "name": "The ABI check alone",
          "verdict": "declined",
          "why": "It records an addition to an open class like any other line, and passes once the dump is renewed.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes"
        },
        {
          "id": "the-probe-as-a-test",
          "name": "A test of what an added member does to a compiled subclass",
          "verdict": "declined",
          "why": "It was tried once, with the results the research names, and the guard keeps members from being added.",
          "source": "plan.md §2.4, §8.7",
          "link": "plan.md#87-what-to-run-r-1025"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A test compares the open classes' blocks of the ABI dump, line by line, with the members written in it.",
            "ref": "plan.md#82-gating-set",
            "excerpt": {
              "ref": "plan.md#82-gating-set",
              "heading": "8.2 Gating set",
              "paragraph": "`gating/bottools/command/definition/OpenCommandClassesGatingTest.kt` (1 case, s3). KDoc: \"Gating tests - the member set of the open command classes is closed: the ABI dump holds the members written here and no other. A member added to one of these classes can break a subclass that a consumer has already compiled, and the check of the dump takes it like any other addition.\"",
              "hash": "766c7f814624"
            }
          },
          {
            "text": "The ABI dump is an input of `bottools-core`'s tests, so they run again when it changes.",
            "ref": "plan.md#67-bottools-corebuildgradlekts",
            "excerpt": {
              "ref": "plan.md#67-bottools-corebuildgradlekts",
              "heading": "6.7 `bottools-core/build.gradle.kts`",
              "paragraph": "The comment on the `Test` tasks (lines 32 and 33) and their block become the following. New are the comment's words, the input `apiDump` and the order after the task of that name.",
              "hash": "027ffbc9db5d"
            }
          },
          {
            "text": "The probe of a subclass and of an added member leaves the closed member set as it was designed.",
            "ref": "plan.md#24-what-a-subclass-and-an-added-member-do",
            "excerpt": {
              "ref": "plan.md#24-what-a-subclass-and-an-added-member-do",
              "heading": "2.4 What a subclass and an added member do",
              "paragraph": "A subclass, while it is constructed:",
              "hash": "aa296546b791"
            }
          }
        ],
        "defense": "The check of the dump takes an added member like any other line, so a second reading is needed that knows which classes are closed. The test holds their blocks as text, and a new open class fails it until its block is written there. The probe ran a subclass compiled against an older base: every kind of added member but an internal one broke it or changed which function it called, so the rule stands as designed.",
        "steps": [
          {
            "id": "s3.input",
            "what": "Make the ABI dump an input of the module's tests, which run after the task that writes it.",
            "files": [
              "bottools-core/build.gradle.kts"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#67-bottools-corebuildgradlekts"
          },
          {
            "id": "s3.guard",
            "what": "Compare the dump's blocks of the open classes with the members written in the test.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/OpenCommandClassesGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#82-gating-set"
          }
        ],
        "tests": [
          "gating — `OpenCommandClassesGatingTest` (new, 1 case): the open command classes have the members written in it and no other"
        ],
        "risks": [
          "The guard reads the dump and not the classes; `apiCheck`, in the same `check`, holds the dump to the classes",
          "Two cases of the probe were not run: an extension on the base, and an `open` member made `final`",
          "What the compiler refuses was tried once and is in no test"
        ],
        "source": "plan.md §2.3, §2.4, §5.7, §6.7, §8.2, §8.7, §9",
        "link": "plan.md#57-the-closed-member-set-and-its-guard"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`OpenCommandClassesGatingTest` was built to compare the dump's blocks of the open classes, and that of `CommandPart`, with a listing in the test.",
            "state": "as-planned"
          },
          {
            "text": "The dump was made an input of the module's tests, which run after a build that also writes it.",
            "state": "as-planned"
          },
          {
            "text": "The probe changed nothing: the dump holds the members as they were designed.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "command-model",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Both files describe one way to write a command, the builder. Every unit updates them for what it adds.",
        "evidence": [
          "`README.md:36` — the definitions, declared as groups and leaves or mounted as parts",
          "`CHANGELOG.md:129` — the unreleased entry on the definitions",
          "`../architecture.md:1900` — every unit updates both files"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "readme-changelog-updated",
          "name": "`README.md` and `CHANGELOG.md` updated for the command classes",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`README.md` and `CHANGELOG.md` describe the command classes.",
            "ref": "plan.md#610-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#610-readme-changelog-and-contributing",
              "heading": "6.10 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows. Its table of artifacts (`README.md:12`), `docs/logging-events.md`, `docs/dokka` and `website/` need no change.",
              "hash": "3659cee2a8df"
            }
          },
          {
            "text": "`CONTRIBUTING.md` states the closed member set, the tests of both styles and the rule on the order of declarations.",
            "ref": "plan.md#610-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#610-readme-changelog-and-contributing",
              "heading": "6.10 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows. Its table of artifacts (`README.md:12`), `docs/logging-events.md`, `docs/dokka` and `website/` need no change.",
              "hash": "3659cee2a8df"
            }
          }
        ],
        "defense": "What `bottools-core` offers grows by a second way to write a command, and these files say what it offers. The contributing guide carries the rules that later work has to follow: no member on an open class, a test in both styles for a feature that both can state, and a property above everything that reads it.",
        "steps": [
          {
            "id": "s1.kdoc",
            "what": "Write the KDoc of the five classes and their members in the stage that adds them.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "id": "s6.documents",
            "what": "Bring the three documents to the text the plan gives.",
            "files": [
              "README.md",
              "CHANGELOG.md",
              "CONTRIBUTING.md"
            ],
            "check": "read against the plan's text",
            "link": "plan.md#610-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [
          "The later units change the same three files, so each lands on top of the one before it"
        ],
        "source": "plan.md §6.10, §7, §11",
        "link": "plan.md#610-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Both were written: the README names the bases and `FunctionCommand` among the ways to define a command, and the changelog has an entry on the classes.",
            "state": "as-planned"
          },
          {
            "text": "The contributing guide was given all three.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "command-model",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The ABI dump names no open command class, and every public declaration this unit adds must reach it. Units that touch the dump land one after the other, the later one renewing it.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:161` — `CommandPart`, which every command class will implement",
          "`../architecture.md:1930` — two units that touch the dump land one after the other",
          "`gradle.properties:3` — the version, `1.0.0-SNAPSHOT`"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-grows-version-kept",
          "name": "The dump renewed with the unit's public declarations, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The ABI dump gains the five classes in 30 lines, and no line of it changes.",
            "ref": "plan.md#611-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#611-the-abi-dump-and-the-version",
              "heading": "6.11 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 1099 to 1129 lines, 30 more, and no line of it changes. The new blocks stand in the dump's own order: `Command` before `CommandDefinitionFailure`; `FunctionCommand` and `GroupCommand` between `ContributionScope` and `GroupScope`; `GuildLeafCommand` and `LeafCommand` between `GroupScope` and `LeafScope`.",
              "hash": "639b0baab7b4"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#611-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#611-the-abi-dump-and-the-version",
              "heading": "6.11 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 1099 to 1129 lines, 30 more, and no line of it changes. The new blocks stand in the dump's own order: `Command` before `CommandDefinitionFailure`; `FunctionCommand` and `GroupCommand` between `ContributionScope` and `GroupScope`; `GuildLeafCommand` and `LeafCommand` between `GroupScope` and `LeafScope`.",
              "hash": "639b0baab7b4"
            }
          }
        ],
        "defense": "A dump that only gains lines shows that no caller of `bottools-core` is affected. Nothing is published, so the version has no reason to move. The internal members and the root's constructor are not in the dump.",
        "steps": [
          {
            "id": "s1.dump",
            "what": "Regenerate the dump and review it.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `./gradlew :bottools-core:check`",
            "link": "plan.md#611-the-abi-dump-and-the-version"
          },
          {
            "id": "s7.proof",
            "what": "Check both modules, detekt in every module, the umbrella's jars, the aggregated API reference and the tests of `build-logic`.",
            "files": [],
            "check": "the runs the plan lists",
            "link": "plan.md#87-what-to-run-r-1025"
          }
        ],
        "tests": [
          "gating — `OpenCommandClassesGatingTest` (new, 1 case, shared): the blocks of the open classes in the dump"
        ],
        "risks": [
          "Units that touch the dump land one after the other: this one follows #111, and each regenerates the dump on top of the last"
        ],
        "source": "plan.md §5.11, §6.11, §8.7, §9, §11",
        "link": "plan.md#611-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The dump gained 30 lines, the blocks of the five classes, and none was changed or removed.",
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
      "id": "what-builds-on-the-classes",
      "group": "Left for later",
      "name": "The bases and the parts that build on the classes",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command`",
      "gap": {
        "kind": "missing",
        "summary": "The bases of this unit cover a group, a leaf and one function. A menu entry, a command over a setting and a command that fetches from an online source each need a base of their own, and nothing runs a command yet.",
        "evidence": [
          "`../architecture.md:711` — the menu and the property commands, further bases of the same shape",
          "`../architecture.md:779` — a base that another module builds on these classes",
          "`../architecture.md:1953` — the units and issues that rely on the open classes"
        ],
        "source": "../architecture.md §13.2",
        "link": "../architecture.md#132-the-contracts-between-the-units"
      },
      "options": [
        {
          "id": "with-later-work",
          "name": "Left to the work that needs each: the property commands (#124, #125), the menu commands (#127), `OnlineCommand<T>` (#8), `GameStatsCommand` (#10), and the test of overlapping invocations (#122)",
          "verdict": "accepted",
          "why": "Each base follows the rule of these classes and closes a member set of its own.",
          "source": "../architecture.md §13.2",
          "link": "../architecture.md#132-the-contracts-between-the-units"
        },
        {
          "id": "verbs-on-every-group",
          "name": "The verbs `get`, `set`, `clear`, `enable` and `disable` as members of every group",
          "verdict": "declined",
          "why": "They would take five common names from every group a consumer writes, in a set that closes at `1.0.0`. Each would repeat a factory the builder needs anyway, which #124 brings.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The commands of a setting and those of the context menus come with the units of this phase that own them.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "07db427f2acc"
            }
          },
          {
            "text": "The open bases of other modules come with the HTTP call surface and with the stats framework.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "07db427f2acc"
            }
          }
        ],
        "defense": "Each of these needs types that this change does not have: a setting, a menu entry, an online source or a dispatcher. What this change fixes for them is the way a base is written, how its member set is guarded, and that a base in another module can make `handle` final and give its subclasses steps of its own.",
        "steps": [],
        "tests": [],
        "risks": [
          "Nothing runs a command until #120, and Discord's own rules are not checked until #113",
          "The plugins (#11 to #15) are what proves the classes before `1.0.0`"
        ],
        "source": "plan.md §4, §11, §12",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No class for a setting's commands or for a context menu was added. They stay with #124, #125 and #127.",
            "state": "as-planned",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each with its owner:",
              "hash": "9a0e0160b4c1"
            }
          },
          {
            "text": "No base of another module was added. The online command stays with #8, and the stats framework's with #10.",
            "state": "as-planned",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each with its owner:",
              "hash": "9a0e0160b4c1"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains five Stable Core classes in `com.spartanlabs.bottools.command.definition`, so a command can be written as a class. Its ABI dump grows from 1099 to 1129 lines and no line changes. Every module is held to one detekt rule more, on the order of declarations, and its API reference shows protected members too. Nothing runs a command until #120, nothing is published and the version stays `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the classes reach consumers with its first release, and this change publishes nothing"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "Its public API gains five classes, and its ABI dump grows from 1099 to 1129 lines with no line changed. No dependency is added, and no type of JDA joins the surface.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "The umbrella's sources and javadoc jars gain the new files and declarations. The aggregated API reference gains the pages of the classes and of the protected members with the site's next deployment.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "Every module of this repository",
        "kind": "system",
        "effect": "behaviour",
        "system": "build-and-ci-skeleton",
        "summary": "The build fails on a property that is read above its declaration, in the sources, the tests and the test fixtures of every module. An undocumented protected declaration fails it too. The one place that broke the first rule, in `StoredText.kt`, is in order.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The CI workflows",
        "kind": "system",
        "effect": "additive",
        "system": "build-and-ci-skeleton",
        "summary": "The jobs are the same. The build job runs the new tests, 36 of them in `bottools-core`, the dump check and the detekt rule, the Dokka job renders the new pages, and the job over `build-logic` runs its seven new cases.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The later units of the command model (#113 to #130)",
        "kind": "system",
        "effect": "additive",
        "system": "command-model",
        "summary": "`command-registration` (#113), which this unit alone blocks, stops waiting; `fake-context` (#122) then waits for the dispatcher (#120) alone. What #115 and #127 add to the settings a class has at once, and #124, #125 and #127 write open classes on these.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The online command (#8), the stats framework (#10), the plugins (#11 to #15) and MagicBot",
        "kind": "consumer",
        "effect": "additive",
        "system": null,
        "summary": "They write their commands as classes or in blocks, and mount both with `add`. `OnlineCommand<T>` extends `LeafCommand` and makes `handle` final, `GameStatsCommand` extends `GroupCommand`, and the plugins prove the classes before `1.0.0`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "#111's consequences and the phase design",
        "kind": "repository",
        "effect": "additive",
        "system": "command-model",
        "summary": "Each takes one dated note. In #111's consequences: a handler written inside a group class calls the function of an interface that the group takes by delegation. In the phase design: detekt's rule on the order of declarations holds for every source of every module.",
        "link": "consequences.md#23-documents-and-boards"
      },
      {
        "who": "The build framework",
        "kind": "repository",
        "effect": "none",
        "system": null,
        "summary": "Nothing changes in it. Its issue SpartanLaboratories/SpartanLabsBuildFramework#110 asks for the setting that the Dokka block of `build-logic` stands in for.",
        "link": "consequences.md#22-github"
      }
    ],
    "adaptation": [
      {
        "who": "The units that write an open class (#124, #125, #127)",
        "need": "required",
        "system": "command-model",
        "summary": "Add the block of each new class, with the members of its own, to `OpenCommandClassesGatingTest`, which fails until it is there.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The units that add what both styles show (#113, #115, #123, #126, #127)",
        "need": "required",
        "system": "command-model",
        "summary": "Add to `DefinitionStylesTest`: #113 the comparison of the registration, #123 that of the help page, and the others the features they bring.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The online command (#8) and the stats framework (#10)",
        "need": "required",
        "system": "command-model",
        "summary": "Guard their open class by a test over the dump of their own module, which that module's build script makes an input of its tests.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The fake context (#122)",
        "need": "required",
        "system": "command-model",
        "summary": "Run overlapping invocations of a command in each style, with a class that keeps a value in a property as the control. Run the leaves of `CommandClassesLinkageTest` through its harness too: they hold the first handlers of another module to run.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The units that touch the ABI dump",
        "need": "required",
        "system": "command-model",
        "summary": "Land one after the other, each regenerating the dump on top of the last. This one follows #111, and the same order holds for the README, the changelog and the contributing guide.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Whoever writes code in this repository",
        "need": "required",
        "system": "build-and-ci-skeleton",
        "summary": "Declare a property above everything that reads it, and give a protected declaration its KDoc.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "Consumers of `bottools-core`",
        "need": "none",
        "system": "command-model",
        "summary": "Nothing to change: the classes are new API, with no new dependency, and neither using nor extending one needs an opt-in.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`Command`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The root of the command classes: a name, a description and `declare`, which mounts it as a `CommandPart`. Its constructor is internal, so only the library's own classes extend it directly. A definition closes the commands it read, also when it is refused; one that a fault of depth cut off stays open.",
        "link": "plan.md#52-the-root-and-the-three-bases"
      },
      {
        "surface": "`GroupCommand`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "command-model",
        "summary": "A group written as a class. A subclass adds its commands and parts with `add` and states help, visibility and access through `settings`. Its member set closes at `1.0.0`.",
        "link": "plan.md#53-what-a-subclass-states-and-where"
      },
      {
        "surface": "`LeafCommand`, `GuildLeafCommand`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "command-model",
        "summary": "A command with a handler, written as a class; the second runs in servers alone. A subclass adds its options, states its settings and overrides one function, `handle`. Their member sets close at `1.0.0`.",
        "link": "plan.md#54-the-handler"
      },
      {
        "surface": "`FunctionCommand`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "A command made from one function, with its options as constructor arguments. It runs in servers and in direct messages and states no settings.",
        "link": "plan.md#55-the-command-made-from-one-function"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "adaptation.3",
        "what": "The fake context (#122) also runs the leaves of `CommandClassesLinkageTest`, the first handlers of another module to run.",
        "why": "A leaf gives its handler to core alone, and the harness of #122 is the first that a test of another module can run a command with.",
        "when": "Correction, answering Quality Review 1",
        "ref": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "entry": "downstream.6",
        "what": "The phase design carries a dated note too, on how far the detekt rule on the order of declarations reaches.",
        "why": "The design has the rule for the library's own commands. detekt cannot tell a command from another class, so it holds for every source.",
        "when": "Document, reconciling the documentation",
        "ref": "consequences.md#23-documents-and-boards"
      },
      {
        "entry": "downstream.3",
        "what": "`bottools-core` gains 36 test cases, not 31.",
        "why": "Five cases were added to close the gaps that Quality Review 1 found in the tests.",
        "ref": "final-implementation.md#the-tests-go-beyond-the-list-the-work-began-with",
        "when": "Document, reconciling the documentation"
      },
      {
        "entry": "api.0",
        "what": "A definition that is refused closes the commands it read, but for one that a fault of depth cut off.",
        "why": "The planned consequences did not say it. Another definition can still mount those commands.",
        "ref": "consequences.md#5-known-gaps",
        "when": "Document, reconciling the documentation"
      },
      {
        "entry": "downstream.7",
        "what": "The build framework has an issue for the setting that the Dokka block of `build-logic` stands in for.",
        "why": "The planned consequences named the follow-up before it was filed.",
        "ref": "consequences.md#6-follow-ups",
        "when": "Document, reconciling the documentation"
      }
    ],
    "dump": {
      "computed": {
        "base": "fc87816",
        "merge": "7cabb6e",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 1099,
            "classes": 137,
            "members": 688
          },
          "after": {
            "lines": 1129,
            "classes": 142,
            "members": 703
          },
          "classes": {
            "added": [
              "Command",
              "FunctionCommand",
              "GroupCommand",
              "GuildLeafCommand",
              "LeafCommand"
            ],
            "removed": []
          },
          "members": {
            "added": 15,
            "removed": []
          },
          "addedKinds": {
            "abstract": 4,
            "final": 1
          },
          "seams": [
            {
              "name": "Command",
              "kind": "abstract",
              "members": 3,
              "implementations": [
                {
                  "name": "FunctionCommand",
                  "nested": false,
                  "isNew": true
                },
                {
                  "name": "GroupCommand",
                  "nested": false,
                  "isNew": true
                },
                {
                  "name": "GuildLeafCommand",
                  "nested": false,
                  "isNew": true
                },
                {
                  "name": "LeafCommand",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "GroupCommand",
              "kind": "abstract",
              "members": 3,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "GuildLeafCommand",
              "kind": "abstract",
              "members": 4,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "LeafCommand",
              "kind": "abstract",
              "members": 4,
              "implementations": [],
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
    "updated": "2026-12-30T21:12:36Z",
    "added": [
      {
        "class": "CommandTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTest.kt",
        "tests": 8,
        "stage": "s1",
        "rows": [
          "class-as-a-part"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "LeafCommandTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/LeafCommandTest.kt",
        "tests": 6,
        "stage": "s1",
        "rows": [
          "stating-a-definition",
          "the-handler"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "GroupCommandTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/GroupCommandTest.kt",
        "tests": 5,
        "stage": "s1",
        "rows": [
          "command-bases",
          "stating-a-definition"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "FunctionCommandTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/FunctionCommandTest.kt",
        "tests": 2,
        "stage": "s1",
        "rows": [
          "function-command"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "DefinitionStylesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt",
        "tests": 10,
        "stage": "s2",
        "rows": [
          "both-styles-table",
          "the-handler"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "CommandClassesLinkageTest",
        "module": "bottools-data-sqlite",
        "testSet": "integration",
        "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/CommandClassesLinkageTest.kt",
        "tests": 1,
        "stage": "s2",
        "rows": [
          "command-bases"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "OpenCommandClassesGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/OpenCommandClassesGatingTest.kt",
        "tests": 1,
        "stage": "s3",
        "rows": [
          "guard-and-probe",
          "closed-member-set",
          "abi-dump-and-version"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "DetektPropertyUsedBeforeDeclarationIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektPropertyUsedBeforeDeclarationIntegrationTest.kt",
        "tests": 5,
        "stage": "s4",
        "rows": [
          "declaration-order-rule"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-30T20:57:49Z"
        }
      }
    ],
    "amended": [
      {
        "class": "DefinitionSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionSurfaceTest.kt",
        "tests": 4,
        "stage": "s1",
        "rows": [
          "closed-member-set"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "CommandDefinitionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt",
        "tests": 6,
        "stage": "s2",
        "rows": [
          "both-styles-table"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        }
      },
      {
        "class": "RootScriptsAgreementGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
        "tests": 20,
        "stage": "s4",
        "rows": [
          "declaration-order-rule"
        ],
        "result": {
          "state": "passed",
          "passed": 20,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-30T20:57:49Z"
        }
      },
      {
        "class": "DokkaAggregationEndToEndTest",
        "module": "build-logic",
        "testSet": "e2e",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt",
        "tests": 4,
        "stage": "s5",
        "rows": [
          "protected-members-in-the-reference"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-30T20:57:49Z"
        }
      },
      {
        "class": "CommandDefinitionNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt",
        "tests": 5,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-30T21:12:36Z"
        },
        "rows": [
          "class-as-a-part"
        ]
      }
    ],
    "relevant": []
  },
  "roadmap": {
    "issue": 5,
    "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
    "asOf": "2026-12-29",
    "items": [
      {
        "issue": 110,
        "title": "Phase 3 · 1 — Command options: typed keys, their factories and the binding of one value",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 111,
        "title": "Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 112,
        "title": "Phase 3 · 3 — The open command classes: groups, leaves and the one-function command",
        "state": "OPEN"
      },
      {
        "issue": 113,
        "title": "Phase 3 · 4 — Registration: Discord's rules as violations, and the projection to JDA's command data",
        "state": "OPEN"
      },
      {
        "issue": 114,
        "title": "Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam",
        "state": "OPEN"
      },
      {
        "issue": 115,
        "title": "Phase 3 · 6 — Checks before a handler: server only, the owner, the bot's permissions, the plugin's switch and the cooldown",
        "state": "OPEN"
      },
      {
        "issue": 116,
        "title": "Phase 3 · 7 — Typed commands: the prefix policy, aliases and path resolution",
        "state": "OPEN"
      },
      {
        "issue": 117,
        "title": "Phase 3 · 8 — Typed commands: the argument parser",
        "state": "OPEN"
      },
      {
        "issue": 118,
        "title": "Phase 3 · 9 — Typed access to a person's own value in the key-value store",
        "state": "OPEN"
      },
      {
        "issue": 119,
        "title": "Phase 3 · 10 — The command context: replies, and acknowledgement on a deadline",
        "state": "OPEN"
      },
      {
        "issue": 120,
        "title": "Phase 3 · 11 — The dispatcher: one path from an invocation to its handler",
        "state": "OPEN"
      },
      {
        "issue": 121,
        "title": "Phase 3 · 12 — The JDA adapters: events in, replies out",
        "state": "OPEN"
      },
      {
        "issue": 122,
        "title": "Phase 3 · 13 — The fake context, and the proof that invocations do not interfere",
        "state": "OPEN"
      },
      {
        "issue": 123,
        "title": "Phase 3 · 14 — Help generated from the tree",
        "state": "OPEN"
      },
      {
        "issue": 124,
        "title": "Phase 3 · 15 — Commands for a setting: the five verbs and the property command",
        "state": "OPEN"
      },
      {
        "issue": 125,
        "title": "Phase 3 · 16 — Commands for a person's own setting",
        "state": "OPEN"
      },
      {
        "issue": 126,
        "title": "Phase 3 · 17 — Suggestions while a person types",
        "state": "OPEN"
      },
      {
        "issue": 127,
        "title": "Phase 3 · 18 — Context-menu entries: a person's and a message's menu",
        "state": "OPEN"
      },
      {
        "issue": 128,
        "title": "Phase 3 · 19 — Component routes: buttons and select menus routed by id",
        "state": "OPEN"
      },
      {
        "issue": 129,
        "title": "Phase 3 · 20 — Stored state for a component, with an expiry",
        "state": "OPEN"
      },
      {
        "issue": 130,
        "title": "Phase 3 · 21 — Channel reservation: a typed shorthand for one group in one channel",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [
    {
      "issue": 122,
      "note": "running the leaves of `CommandClassesLinkageTest`, the first handlers of another module to run"
    },
    {
      "issue": 16,
      "note": "the close of the member sets at `1.0.0`"
    },
    {
      "issue": 110,
      "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
      "note": "the visibilities of the API reference as a setting of the build framework; the Dokka block of `build-logic` goes once it is there"
    },
    {
      "name": "A `FunctionCommand` with settings, or for servers alone",
      "note": "the change that needs it, as a further constructor; no issue holds it yet"
    },
    {
      "name": "The detekt rule's test, run again when detekt moves",
      "note": "the change that moves the build framework, which brings detekt"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The research's verification was recorded at 2026-12-30 00:48:47 UTC: The event was sent after the planning ended; this is the clock reading from the moment it happened. It is recorded at 00:01:40 UTC; the visits it bounds (interview, plan) move with it.",
        "when": "2026-12-30",
        "retime": {
          "event": "researched",
          "from": "2026-12-30T00:48:47Z",
          "to": "2026-12-30T00:01:40Z"
        }
      },
      {
        "what": "A plan stage's opening was recorded at 2026-12-30 00:48:49 UTC: The event was sent after the planning ended; this is the clock reading from the moment it happened. It is recorded at 00:01:41 UTC.",
        "when": "2026-12-30",
        "retime": {
          "event": "plan-stage",
          "from": "2026-12-30T00:48:49Z",
          "to": "2026-12-30T00:01:41Z"
        }
      },
      {
        "what": "A plan stage's opening was recorded at 2026-12-30 00:48:50 UTC: The event was sent after the planning ended; this is the clock reading from the moment it happened. It is recorded at 00:35:45 UTC.",
        "when": "2026-12-30",
        "retime": {
          "event": "plan-stage",
          "from": "2026-12-30T00:48:50Z",
          "to": "2026-12-30T00:35:45Z"
        }
      },
      {
        "what": "Two of the plan's stage times and the links of its two open points were recorded wrongly. The plan's stage events reached the board together, so several stages were stamped with one arrival time, and correcting the opening of the draft and of the consequences moved the stage after each along with it. The check read as started at 00:01:41 UTC and the report at 00:35:45 UTC. By the run's own clock readings, sent with each stage, the draft ended and the check started at 00:26:38 UTC, and the consequences ended and the report started at 00:46:45 UTC, when the two open points were raised; the finished plan visit holds the same times. The open points also read as raised against a file that was not in the tree; `plan.md` is there now, and both link its section 13. Checked: every stage starts where the one before it ends, inside the plan visit.",
        "when": "2026-12-30"
      },
      {
        "what": "The two resolved open points in the trail linked the plan's section 13, which left the plan when both were settled. They link the sections that hold the decisions now: §5.10 on the API reference and §5.9 on the order of declarations.",
        "when": "2026-12-30"
      },
      {
        "what": "Five of the plan's steps linked four sections of `plan.md` whose headings changed when the plan was brought up to date after Quality Review 1: `CommandTest` (8 cases), `LeafCommandTest` (6 cases, linked by two steps), `FunctionCommandTest` (2 cases) and §8.4, now \"Integration and nonfunctional sets\". The links name the headings as they read now. The steps themselves are unchanged.",
        "when": "2026-12-30"
      },
      {
        "what": "The two resolved open points linked the plan's section 13, which left the plan when both were settled. On the list of open points and on the finished plan visit they now link the sections that hold the decisions, as the trail does: §5.10 on the API reference and §5.9 on the order of declarations.",
        "when": "2026-12-30"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "110": "../110-command-options/dashboard.html",
    "111": "../111-command-definition/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "command-model": "../../../../dashboards/command-model/index.html"
    }
  }
}
);
