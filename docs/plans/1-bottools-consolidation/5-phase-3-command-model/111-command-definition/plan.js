/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 111,
  "slug": "111-command-definition",
  "folder": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition",
  "kind": "issue",
  "title": "Command definitions",
  "issueTitle": "Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze",
  "function": "Nothing in `bottools-core` defines a command. The old commands are mutable objects: a child enters itself in its parent while it is constructed, a second command of one name silently replaces the first, and the running call is kept in the command's own fields. This run adds the definitions of the command model: the shared vocabulary of a command and one use of it; `Access`, what a definition declares about who may run it; the context a handler receives; a builder whose scopes write one internal description, with ready-made parts added by `add`; and one `build()` that returns an immutable `CommandTree` or every violation at once. The model's rules are tested as a pure function. Unit 2 of #5, the command model, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-29T05:34:03Z",
  "parent": {
    "issue": 5,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-111-command-definition",
  "baseline": {
    "ref": "main",
    "sha": "5ba69902249d4c1620b1224888bf29a74e0a59de",
    "date": "2026-12-28"
  },
  "asBuilt": {
    "sha": "30b90acc6b837ca3fa5733ee4851781d65a39d6b",
    "merge": "30b90acc6b837ca3fa5733ee4851781d65a39d6b",
    "pr": 138,
    "date": "2026-12-29",
    "at": "2026-12-29T22:45:49Z",
    "footprint": {
      "computed": {
        "base": "c354f1b",
        "merge": "30b90ac",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 167,
        "add": 59542,
        "del": 6109,
        "byKind": {
          "code": {
            "files": 27,
            "add": 1641,
            "del": 0
          },
          "tests": {
            "files": 21,
            "add": 2484,
            "del": 0
          },
          "dump": {
            "files": 1,
            "add": 213,
            "del": 0
          },
          "documents": {
            "files": 71,
            "add": 9272,
            "del": 8
          },
          "boards": {
            "files": 47,
            "add": 45932,
            "del": 6101
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 115,
          "add": 55177,
          "del": 6101,
          "kinds": {
            "documents": 9245,
            "boards": 52033
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 98,
              "add": 52977,
              "del": 5199,
              "kinds": {
                "documents": 9245,
                "boards": 48931
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 92,
                  "add": 50419,
                  "del": 5023,
                  "kinds": {
                    "documents": 9245,
                    "boards": 46197
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/",
                      "files": 76,
                      "add": 49712,
                      "del": 4948,
                      "kinds": {
                        "documents": 9241,
                        "boards": 45419
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-bottools-consolidation/2-phase-0-history-rewrite/",
                      "files": 9,
                      "add": 75,
                      "del": 24,
                      "kinds": {
                        "boards": 99
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/",
                      "files": 3,
                      "add": 24,
                      "del": 6,
                      "kinds": {
                        "boards": 30
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/94-bottools-and-magicbot/",
                  "files": 3,
                  "add": 12,
                  "del": 3,
                  "kinds": {
                    "boards": 15
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 17,
              "add": 2200,
              "del": 902,
              "kinds": {
                "boards": 3102
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/command-model/",
                  "files": 4,
                  "add": 2016,
                  "del": 762,
                  "kinds": {
                    "boards": 2778
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/settings/",
                  "files": 4,
                  "add": 32,
                  "del": 30,
                  "kinds": {
                    "boards": 62
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/storage/",
                  "files": 4,
                  "add": 26,
                  "del": 24,
                  "kinds": {
                    "boards": 50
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
          "add": 4338,
          "del": 0,
          "kinds": {
            "code": 1641,
            "tests": 2484,
            "dump": 213
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 48,
              "add": 4125,
              "del": 0,
              "kinds": {
                "code": 1641,
                "tests": 2484
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 21,
                  "add": 2484,
                  "del": 0,
                  "kinds": {
                    "tests": 2484
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 21,
                      "add": 2484,
                      "del": 0,
                      "kinds": {
                        "tests": 2484
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 27,
                  "add": 1641,
                  "del": 0,
                  "kinds": {
                    "code": 1641
                  },
                  "system": null,
                  "systems": 1,
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 27,
                      "add": 1641,
                      "del": 0,
                      "kinds": {
                        "code": 1641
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
              "add": 213,
              "del": 0,
              "kinds": {
                "dump": 213
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/dashboard.html",
          "add": 11972,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/plan.js",
          "add": 6243,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/plan.json",
          "add": 6240,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/dashboard.html",
          "add": 4001,
          "del": 1359,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/plan.js",
          "add": 3973,
          "del": 1341,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/plan.json",
          "add": 3973,
          "del": 1341,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/plan.md",
          "add": 2918,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/dashboard.html",
          "add": 1357,
          "del": 303,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/plan.js",
          "add": 1356,
          "del": 302,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/plan.json",
          "add": 1356,
          "del": 302,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/index.html",
          "add": 1008,
          "del": 381,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/content.json",
          "add": 944,
          "del": 360,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 888,
          "del": 79,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 829,
          "del": 47,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 829,
          "del": 47,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-4/4-DefinitionRulesTest.md",
          "add": 393,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt",
          "add": 365,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-5/5-CommandPartTest.md",
          "add": 351,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandPartTest.kt",
          "add": 320,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 220,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-3/3-CommandTreeBuilderTest.md",
          "add": 239,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/consequences.md",
          "add": 239,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/final-implementation.md",
          "add": 229,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-3/3-NodeSettingsTest.md",
          "add": 224,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/api/bottools-core.api",
          "add": 213,
          "del": 0,
          "bin": false,
          "kind": "dump",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeBuilderTest.kt",
          "add": 213,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 192,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 192,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/NodeSettingsTest.kt",
          "add": 197,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-6/6-DefinitionTextsDeterministicTest.md",
          "add": 175,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-3/3-CommandScopeTest.md",
          "add": 170,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/src/stage-3/3-Declarations.md",
          "add": 159,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DefinitionTextsDeterministicTest.kt",
          "add": 151,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-6/6-CommandDefinitionNonFunctionalTest.md",
          "add": 150,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt",
          "add": 148,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-6/6-CommandDefinitionGatingTest.md",
          "add": 147,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandScopeTest.kt",
          "add": 144,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/src/stage-3/3-CommandNode.md",
          "add": 143,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/src/stage-4/4-DefinitionRules.md",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt",
          "add": 124,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-3/3-CommandTreeTest.md",
          "add": 124,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt",
          "add": 121,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/src/stage-1/1-Access.md",
          "add": 118,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/src/stage-3/3-ExpandedDefinition.md",
          "add": 118,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt",
          "add": 117,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/test/stage-4/4-CommandDefinitionFailureTest.md",
          "add": 116,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DefinitionRules.kt",
          "add": 107,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 63,
          "del": 43,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/src/stage-1/1-InvocationLocation.md",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/111-command-definition/bluf-files/src/stage-3/3-CommandTreeBuilder.md",
          "add": 104,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 117,
        "add": 5329,
        "del": 159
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
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-29T22:53:46Z",
    "updated": "2026-12-29T22:53:46Z",
    "detail": "Landed in PR #138.",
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
        "text": "A group states a visibility or an acknowledgement. What does that do for its subcommands?",
        "options": [
          "Visibility carries down as a default; an acknowledgement is a leaf's alone",
          "Both carry down, and the nearest statement wins",
          "Neither can be stated on a group",
          "A group can state both, for its own help page alone"
        ],
        "answer": "A group's visibility carries down to its subcommands as a default; an acknowledgement is stated on a leaf alone.",
        "asked": "2026-12-29T06:07:52Z",
        "answered": "2026-12-29T16:06:35Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "Shared words and access",
        "state": "done",
        "rows": [
          "shared-vocabulary",
          "access-value",
          "builder-scopes",
          "definition-tests",
          "abi-dump-and-version"
        ],
        "brief": "The words of an invocation and the access of a command are values with their own equality and text",
        "kind": "work",
        "steps": [
          {
            "id": "marker",
            "name": "BotToolsDsl"
          },
          {
            "id": "words",
            "name": "CommandPath, Invocation, InvocationLocation, Visibility and Acknowledgement"
          },
          {
            "id": "access",
            "name": "Access, its lock and its combination"
          },
          {
            "id": "tests",
            "name": "the classes for the words and for access"
          }
        ],
        "started": "2026-12-29T18:04:00Z",
        "finished": "2026-12-29T20:28:42Z",
        "report": "The words of an invocation and the access of a command are immutable values with their own text, and two accesses combine into the stricter level, locked when either is. The module's check passes with 883 tests, 16 of them new, and the dump has 998 lines as planned."
      },
      {
        "id": "s2",
        "name": "What a handler receives",
        "state": "done",
        "rows": [
          "command-context",
          "definition-tests",
          "abi-dump-and-version"
        ],
        "brief": "A handler's context names its invocation and reads the options bound for it",
        "kind": "work",
        "steps": [
          {
            "id": "contexts",
            "name": "CommandContext and GuildCommandContext"
          },
          {
            "id": "arguments",
            "name": "BoundArguments"
          },
          {
            "id": "tests",
            "name": "the bound arguments and the contexts' gate"
          }
        ],
        "started": "2026-12-29T20:28:42Z",
        "finished": "2026-12-29T20:30:18Z",
        "report": "A handler has its two contexts, which name the invocation and read its options, and in a server-only command the server is always there. The module's check passes with 889 tests, 6 of them new, and the dump has 1014 lines as planned."
      },
      {
        "id": "s3",
        "name": "Definitions into a tree",
        "state": "done",
        "rows": [
          "access-value",
          "builder-scopes",
          "contributions",
          "the-freeze",
          "command-tree",
          "definition-tests",
          "abi-dump-and-version"
        ],
        "brief": "A definition is written in scopes and frozen into a tree that cannot change",
        "kind": "work",
        "steps": [
          {
            "id": "scopes",
            "name": "the scopes and the settings"
          },
          {
            "id": "records",
            "name": "the seal, the settings and the declarations"
          },
          {
            "id": "tree",
            "name": "CommandTree, its nodes and its path table"
          },
          {
            "id": "freeze",
            "name": "the expansion, the builder and commandTree"
          },
          {
            "id": "tests",
            "name": "the shared support and the classes for scopes, settings, builder and tree"
          }
        ],
        "started": "2026-12-29T20:30:18Z",
        "finished": "2026-12-29T20:35:38Z",
        "report": "Commands are declared in nested blocks, one contribution for each plugin, and built into a tree that cannot change, each node with its settings as they hold there. The module's check passes with 915 tests, 26 of them new, the dump has 1079 lines as planned, and the code of the first three stages is on the branch."
      },
      {
        "id": "s4",
        "name": "The rules",
        "state": "done",
        "rows": [
          "the-freeze",
          "definition-tests",
          "abi-dump-and-version"
        ],
        "brief": "A faulty definition is refused with every problem at once, each with its command and its plugin",
        "kind": "work",
        "steps": [
          {
            "id": "failure",
            "name": "CommandViolation and CommandDefinitionFailure"
          },
          {
            "id": "rules",
            "name": "the model's rules and the pass over them"
          },
          {
            "id": "freeze",
            "name": "the rules applied before a tree is made"
          },
          {
            "id": "tests",
            "name": "the classes for the rules and the failure"
          }
        ],
        "started": "2026-12-29T20:35:38Z",
        "finished": "2026-12-29T20:38:42Z",
        "report": "A faulty definition is refused when it is built, with every problem found listed at once, each with its plugin and the command it is about. The module's check passes with 933 tests, 18 of them new, the dump has 1094 lines as planned, and the code is on the branch."
      },
      {
        "id": "s5",
        "name": "Ready-made parts",
        "state": "done",
        "rows": [
          "command-part",
          "definition-tests",
          "abi-dump-and-version"
        ],
        "brief": "A ready-made part is mounted in any scope and gives fresh commands at each place",
        "kind": "work",
        "steps": [
          {
            "id": "part",
            "name": "CommandPart and add"
          },
          {
            "id": "expansion",
            "name": "mounted parts and their bound"
          },
          {
            "id": "tests",
            "name": "CommandPartTest"
          }
        ],
        "started": "2026-12-29T20:38:42Z",
        "finished": "2026-12-29T20:41:46Z",
        "report": "A ready-made part is written once and mounted in any scope, any number of times, with commands of its own at each place, and parts nested more than 16 deep are refused. The module's check passes with 947 tests, 14 of them new, and the dump has the planned 1099 lines."
      },
      {
        "id": "s6",
        "name": "Smoke, surface and texts",
        "state": "done",
        "rows": [
          "command-context",
          "builder-scopes",
          "command-part",
          "the-freeze",
          "command-tree",
          "definition-tests"
        ],
        "brief": "A whole definition passes a smoke run, the gates and the marker are in place, and every message is fixed",
        "kind": "work",
        "steps": [
          {
            "id": "smoke",
            "name": "the gating class"
          },
          {
            "id": "surface",
            "name": "the gates, the marker and the settings"
          },
          {
            "id": "texts",
            "name": "the messages"
          }
        ],
        "started": "2026-12-29T20:41:46Z",
        "finished": "2026-12-29T20:43:30Z",
        "report": "A smoke run takes a whole definition to its tree, runs a handler and reads the problems of a faulty one, and tests hold the gated types, the marker and every message. The module's check passes with 967 tests in 138 classes, as planned, 20 of them new."
      },
      {
        "id": "s7",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "The repository's documents describe the definitions",
        "kind": "work",
        "steps": [
          {
            "id": "documents",
            "name": "README.md"
          }
        ],
        "started": "2026-12-29T20:43:30Z",
        "finished": "2026-12-29T20:44:10Z",
        "report": "The README, the changelog and the contributing guide describe how commands are defined and checked, and the README and the changelog say that nothing runs them yet. This stage has no tests, as planned."
      },
      {
        "id": "s8",
        "name": "Proof",
        "state": "done",
        "rows": [
          "definition-tests",
          "abi-dump-and-version"
        ],
        "brief": "The module and the API reference pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "core",
            "name": "check bottools-core"
          },
          {
            "id": "sets",
            "name": "run each set's task"
          },
          {
            "id": "reference",
            "name": "check the umbrella's jars and the aggregated reference"
          }
        ],
        "started": "2026-12-29T20:44:10Z",
        "finished": "2026-12-29T20:47:45Z",
        "report": "The module's whole check passes, run again from nothing: 967 tests in 138 classes, none failed or skipped. The gating (78), component (675) and deterministic (158) sets pass on their own, with every new test class in its set. The check of the umbrella's javadoc jar passed. The new declarations are in the umbrella's sources jar and in the aggregated API reference; that last check passed on its second try, after Maven Central's rate limit stopped the first.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [
      {
        "text": "A contribution whose block builds the definition itself was left out of the tree without an error",
        "raised": "plan-stage",
        "ref": "`plan.md` (not in the tree, so not linked)",
        "shownOpen": "2026-12-29T18:00:27Z",
        "resolved": "2026-12-29T17:37:40Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-29T22:53:46Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-29T05:34:03Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-29T05:34:03Z",
          "ended": "2026-12-29T06:07:52Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-29T05:34:03Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "A group states a visibility or an acknowledgement. What does that do for its subcommands?",
              "options": [
                "Visibility carries down as a default; an acknowledgement is a leaf's alone",
                "Both carry down, and the nearest statement wins",
                "Neither can be stated on a group",
                "A group can state both, for its own help page alone"
              ],
              "answer": "A group's visibility carries down to its subcommands as a default; an acknowledgement is stated on a leaf alone.",
              "asked": "2026-12-29T06:07:52Z",
              "answered": "2026-12-29T16:06:35Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-29T16:06:35Z",
          "ended": "2026-12-29T17:13:04Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-29T16:06:35Z"
          },
          "detail": "A group's visibility carries down to its subcommands as a default; an acknowledgement is stated on a leaf alone.",
          "interview": [
            {
              "text": "A group states a visibility or an acknowledgement. What does that do for its subcommands?",
              "options": [
                "Visibility carries down as a default; an acknowledgement is a leaf's alone",
                "Both carry down, and the nearest statement wins",
                "Neither can be stated on a group",
                "A group can state both, for its own help page alone"
              ],
              "answer": "A group's visibility carries down to its subcommands as a default; an acknowledgement is stated on a leaf alone.",
              "asked": "2026-12-29T06:07:52Z",
              "answered": "2026-12-29T16:06:35Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-29T17:13:04Z",
          "ended": "2026-12-29T18:01:00Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-29T18:00:28Z"
          },
          "detail": "`consequences.md` records that nothing is published and no other module changes, what each later unit takes, who brings the locale and JDA's event to a context, the known gaps, what settles each assumption, and the follow-ups.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-29T17:13:04Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-29T17:13:04Z",
                "finished": "2026-12-29T17:13:08Z",
                "report": "The slice holds on the current code and on the first command unit as built; the plan differs from the phase design in that an acknowledgement is a setting of a leaf alone, and a problem of no command names no path."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-29T17:13:08Z",
                "finished": "2026-12-29T17:22:23Z",
                "report": "The plan is drafted in full: six stages, a listing for each main file, and 97 test cases in 17 classes."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-29T17:22:23Z",
                "finished": "2026-12-29T18:00:27Z",
                "report": "The check corrected the plan in place: a block that builds the definition itself is now refused, the largest stage became two, repeated options are reported in the order declared, and the tree prints `CommandTree(commands=2)`; its listings and 100 test cases compile and run outside the repository's build, which has not run yet.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-29T18:00:27Z",
                "finished": "2026-12-29T18:00:28Z",
                "report": "`consequences.md` records that nothing is published and no other module changes, what each later unit takes, who brings the locale and JDA's event to a context, the known gaps, what settles each assumption, and the follow-ups."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-29T18:00:28Z",
                "finished": "2026-12-29T18:01:00Z",
                "report": "The plan is accepted with no open question: one description, written in scopes and ready-made parts, is frozen once into a tree that cannot change or into one failure that lists every problem, in eight stages with 100 test cases."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-29T18:01:00Z",
          "ended": "2026-12-29T18:04:00Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-29T18:01:00Z"
          },
          "detail": "The plan is accepted with no open question: one description, written in scopes and ready-made parts, is frozen once into a tree that cannot change or into one failure that lists every problem, in eight stages with 100 test cases.",
          "branch": "feat/issue-111-command-definition"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-29T18:04:00Z",
          "ended": "2026-12-29T18:04:05Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "branch-cut",
            "at": "2026-12-29T18:04:00Z"
          },
          "detail": "Branch `feat/issue-111-command-definition` cut; implementation starts at s1: Shared words and access.",
          "stages": [
            {
              "id": "s1",
              "name": "Shared words and access",
              "state": "current",
              "rows": [
                "shared-vocabulary",
                "access-value",
                "builder-scopes",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "marker",
                  "name": "BotToolsDsl"
                },
                {
                  "id": "words",
                  "name": "CommandPath, Invocation, InvocationLocation, Visibility and Acknowledgement"
                },
                {
                  "id": "access",
                  "name": "Access, its lock and its combination"
                },
                {
                  "id": "tests",
                  "name": "the classes for the words and for access"
                }
              ],
              "brief": "The words of an invocation and the access of a command are values with their own equality and text",
              "started": "2026-12-29T18:04:00Z"
            },
            {
              "id": "s2",
              "name": "What a handler receives",
              "state": "todo",
              "rows": [
                "command-context",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "contexts",
                  "name": "CommandContext and GuildCommandContext"
                },
                {
                  "id": "arguments",
                  "name": "BoundArguments"
                },
                {
                  "id": "tests",
                  "name": "the bound arguments and the contexts' gate"
                }
              ],
              "brief": "A handler's context names its invocation and reads the options bound for it"
            },
            {
              "id": "s3",
              "name": "Definitions into a tree",
              "state": "todo",
              "rows": [
                "builder-scopes",
                "contributions",
                "the-freeze",
                "command-tree",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "scopes",
                  "name": "the scopes and the settings"
                },
                {
                  "id": "records",
                  "name": "the seal, the settings and the declarations"
                },
                {
                  "id": "tree",
                  "name": "CommandTree, its nodes and its path table"
                },
                {
                  "id": "freeze",
                  "name": "the expansion, the builder and commandTree"
                },
                {
                  "id": "tests",
                  "name": "the shared support and the classes for scopes, settings, builder and tree"
                }
              ],
              "brief": "A definition is written in scopes and frozen into a tree that cannot change"
            },
            {
              "id": "s4",
              "name": "The rules",
              "state": "todo",
              "rows": [
                "the-freeze",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "failure",
                  "name": "CommandViolation and CommandDefinitionFailure"
                },
                {
                  "id": "rules",
                  "name": "the model's rules and the pass over them"
                },
                {
                  "id": "freeze",
                  "name": "the rules applied before a tree is made"
                },
                {
                  "id": "tests",
                  "name": "the classes for the rules and the failure"
                }
              ],
              "brief": "A faulty definition is refused with every problem at once, each with its command and its plugin"
            },
            {
              "id": "s5",
              "name": "Ready-made parts",
              "state": "todo",
              "rows": [
                "command-part",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "part",
                  "name": "CommandPart and add"
                },
                {
                  "id": "expansion",
                  "name": "mounted parts and their bound"
                },
                {
                  "id": "tests",
                  "name": "CommandPartTest"
                }
              ],
              "brief": "A ready-made part is mounted in any scope and gives fresh commands at each place"
            },
            {
              "id": "s6",
              "name": "Smoke, surface and texts",
              "state": "todo",
              "rows": [
                "command-context",
                "builder-scopes",
                "command-part",
                "the-freeze",
                "command-tree",
                "definition-tests"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "smoke",
                  "name": "the gating class"
                },
                {
                  "id": "surface",
                  "name": "the gates, the marker and the settings"
                },
                {
                  "id": "texts",
                  "name": "the messages"
                }
              ],
              "brief": "A whole definition passes a smoke run, the gates and the marker are in place, and every message is fixed"
            },
            {
              "id": "s7",
              "name": "Documents",
              "state": "todo",
              "rows": [
                "readme-changelog"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "documents",
                  "name": "README.md"
                }
              ],
              "brief": "The repository's documents describe the definitions"
            },
            {
              "id": "s8",
              "name": "Proof",
              "state": "todo",
              "rows": [
                "definition-tests",
                "abi-dump-and-version"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core"
                },
                {
                  "id": "sets",
                  "name": "run each set's task"
                },
                {
                  "id": "reference",
                  "name": "check the umbrella's jars and the aggregated reference"
                }
              ],
              "brief": "The module and the API reference pass with the change"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-29T20:25:00Z",
          "ended": "2026-12-29T20:49:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T20:47:45Z",
            "note": "s8 reported done; Quality Review next"
          },
          "detail": "The module's whole check passes, run again from nothing: 967 tests in 138 classes, none failed or skipped. The gating (78), component (675) and deterministic (158) sets pass on their own, with every new test class in its set. The check of the umbrella's javadoc jar passed. The new declarations are in the umbrella's sources jar and in the aggregated API reference; that last check passed on its second try, after Maven Central's rate limit stopped the first.",
          "stages": [
            {
              "id": "s1",
              "name": "Shared words and access",
              "state": "done",
              "rows": [
                "shared-vocabulary",
                "access-value",
                "builder-scopes",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "brief": "The words of an invocation and the access of a command are values with their own equality and text",
              "kind": "work",
              "steps": [
                {
                  "id": "marker",
                  "name": "BotToolsDsl"
                },
                {
                  "id": "words",
                  "name": "CommandPath, Invocation, InvocationLocation, Visibility and Acknowledgement"
                },
                {
                  "id": "access",
                  "name": "Access, its lock and its combination"
                },
                {
                  "id": "tests",
                  "name": "the classes for the words and for access"
                }
              ],
              "started": "2026-12-29T18:04:00Z",
              "finished": "2026-12-29T20:28:42Z",
              "report": "The words of an invocation and the access of a command are immutable values with their own text, and two accesses combine into the stricter level, locked when either is. The module's check passes with 883 tests, 16 of them new, and the dump has 998 lines as planned."
            },
            {
              "id": "s2",
              "name": "What a handler receives",
              "state": "done",
              "rows": [
                "command-context",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "brief": "A handler's context names its invocation and reads the options bound for it",
              "kind": "work",
              "steps": [
                {
                  "id": "contexts",
                  "name": "CommandContext and GuildCommandContext"
                },
                {
                  "id": "arguments",
                  "name": "BoundArguments"
                },
                {
                  "id": "tests",
                  "name": "the bound arguments and the contexts' gate"
                }
              ],
              "started": "2026-12-29T20:28:42Z",
              "finished": "2026-12-29T20:30:18Z",
              "report": "A handler has its two contexts, which name the invocation and read its options, and in a server-only command the server is always there. The module's check passes with 889 tests, 6 of them new, and the dump has 1014 lines as planned."
            },
            {
              "id": "s3",
              "name": "Definitions into a tree",
              "state": "done",
              "rows": [
                "access-value",
                "builder-scopes",
                "contributions",
                "the-freeze",
                "command-tree",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "brief": "A definition is written in scopes and frozen into a tree that cannot change",
              "kind": "work",
              "steps": [
                {
                  "id": "scopes",
                  "name": "the scopes and the settings"
                },
                {
                  "id": "records",
                  "name": "the seal, the settings and the declarations"
                },
                {
                  "id": "tree",
                  "name": "CommandTree, its nodes and its path table"
                },
                {
                  "id": "freeze",
                  "name": "the expansion, the builder and commandTree"
                },
                {
                  "id": "tests",
                  "name": "the shared support and the classes for scopes, settings, builder and tree"
                }
              ],
              "started": "2026-12-29T20:30:18Z",
              "finished": "2026-12-29T20:35:38Z",
              "report": "Commands are declared in nested blocks, one contribution for each plugin, and built into a tree that cannot change, each node with its settings as they hold there. The module's check passes with 915 tests, 26 of them new, the dump has 1079 lines as planned, and the code of the first three stages is on the branch."
            },
            {
              "id": "s4",
              "name": "The rules",
              "state": "done",
              "rows": [
                "the-freeze",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "brief": "A faulty definition is refused with every problem at once, each with its command and its plugin",
              "kind": "work",
              "steps": [
                {
                  "id": "failure",
                  "name": "CommandViolation and CommandDefinitionFailure"
                },
                {
                  "id": "rules",
                  "name": "the model's rules and the pass over them"
                },
                {
                  "id": "freeze",
                  "name": "the rules applied before a tree is made"
                },
                {
                  "id": "tests",
                  "name": "the classes for the rules and the failure"
                }
              ],
              "started": "2026-12-29T20:35:38Z",
              "finished": "2026-12-29T20:38:42Z",
              "report": "A faulty definition is refused when it is built, with every problem found listed at once, each with its plugin and the command it is about. The module's check passes with 933 tests, 18 of them new, the dump has 1094 lines as planned, and the code is on the branch."
            },
            {
              "id": "s5",
              "name": "Ready-made parts",
              "state": "done",
              "rows": [
                "command-part",
                "definition-tests",
                "abi-dump-and-version"
              ],
              "brief": "A ready-made part is mounted in any scope and gives fresh commands at each place",
              "kind": "work",
              "steps": [
                {
                  "id": "part",
                  "name": "CommandPart and add"
                },
                {
                  "id": "expansion",
                  "name": "mounted parts and their bound"
                },
                {
                  "id": "tests",
                  "name": "CommandPartTest"
                }
              ],
              "started": "2026-12-29T20:38:42Z",
              "finished": "2026-12-29T20:41:46Z",
              "report": "A ready-made part is written once and mounted in any scope, any number of times, with commands of its own at each place, and parts nested more than 16 deep are refused. The module's check passes with 947 tests, 14 of them new, and the dump has the planned 1099 lines."
            },
            {
              "id": "s6",
              "name": "Smoke, surface and texts",
              "state": "done",
              "rows": [
                "command-context",
                "builder-scopes",
                "command-part",
                "the-freeze",
                "command-tree",
                "definition-tests"
              ],
              "brief": "A whole definition passes a smoke run, the gates and the marker are in place, and every message is fixed",
              "kind": "work",
              "steps": [
                {
                  "id": "smoke",
                  "name": "the gating class"
                },
                {
                  "id": "surface",
                  "name": "the gates, the marker and the settings"
                },
                {
                  "id": "texts",
                  "name": "the messages"
                }
              ],
              "started": "2026-12-29T20:41:46Z",
              "finished": "2026-12-29T20:43:30Z",
              "report": "A smoke run takes a whole definition to its tree, runs a handler and reads the problems of a faulty one, and tests hold the gated types, the marker and every message. The module's check passes with 967 tests in 138 classes, as planned, 20 of them new."
            },
            {
              "id": "s7",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "The repository's documents describe the definitions",
              "kind": "work",
              "steps": [
                {
                  "id": "documents",
                  "name": "README.md"
                }
              ],
              "started": "2026-12-29T20:43:30Z",
              "finished": "2026-12-29T20:44:10Z",
              "report": "The README, the changelog and the contributing guide describe how commands are defined and checked, and the README and the changelog say that nothing runs them yet. This stage has no tests, as planned."
            },
            {
              "id": "s8",
              "name": "Proof",
              "state": "done",
              "rows": [
                "definition-tests",
                "abi-dump-and-version"
              ],
              "brief": "The module and the API reference pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core"
                },
                {
                  "id": "sets",
                  "name": "run each set's task"
                },
                {
                  "id": "reference",
                  "name": "check the umbrella's jars and the aggregated reference"
                }
              ],
              "started": "2026-12-29T20:44:10Z",
              "finished": "2026-12-29T20:47:45Z",
              "report": "The module's whole check passes, run again from nothing: 967 tests in 138 classes, none failed or skipped. The gating (78), component (675) and deterministic (158) sets pass on their own, with every new test class in its set. The check of the umbrella's javadoc jar passed. The new declarations are in the umbrella's sources jar and in the aggregated API reference; that last check passed on its second try, after Maven Central's rate limit stopped the first.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-29T20:49:30Z",
          "ended": "2026-12-29T20:55:30Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T20:49:30Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T20:55:30Z",
              "findings": {
                "test": 11,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 10
              },
              "route": "remediation",
              "note": "The code review has no finding, and all 1007 tests that ran passed, in 141 classes. The eleven findings, one of them minor, all ask for work on the tests: ready-made parts combined with inherited settings, with siblings and with other faults; guarantees that only the documentation states; and clearer names."
            }
          ]
        },
        {
          "since": "2026-12-29T21:02:30Z",
          "ended": "2026-12-29T21:06:08Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T21:02:30Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T21:06:08Z",
              "findings": {
                "test": 0,
                "code": 2
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "note": "The test audit is clean, and all eleven earlier findings are closed. The code review asks for two things, neither in the main code: the case in which many threads close one seal rarely notices a seal that is not atomic, and one sentence of the as-built record is not true of two gating cases. All 1024 tests that ran passed, in 143 classes."
            }
          ]
        },
        {
          "since": "2026-12-29T21:17:14Z",
          "ended": "2026-12-29T21:18:53Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T21:17:14Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "approved",
              "date": "2026-12-29",
              "at": "2026-12-29T21:18:53Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "note": "Neither the test audit nor the code review has a finding. The seal case failed in 20 of 20 runs against each of two seals that are not atomic, and never against the real one. All 1024 tests of the changed module and the two that depend on it passed, in 143 classes."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-29T20:55:30Z",
          "ended": "2026-12-29T21:02:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T21:02:20Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Seventeen more cases, two of the classes new, close every finding, and twelve cases have clearer names; no code outside the tests changed. The change now has 117 cases in 19 classes against the plan's 100 in 17, and the module's check passes with 984 tests in 140 classes. The closing check of the build had also passed :bottools:verifyUmbrellaJavadocJar, with the sources jar and the API reference. Code and record are at 5c8eff2.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-29T20:55:30Z",
                "finished": "2026-12-29T21:02:20Z",
                "report": "Seventeen more cases, two of the classes new, close every finding, and twelve cases have clearer names; no code outside the tests changed. The change now has 117 cases in 19 classes against the plan's 100 in 17, and the module's check passes with 984 tests in 140 classes. The closing check of the build had also passed :bottools:verifyUmbrellaJavadocJar, with the sources jar and the API reference. Code and record are at 5c8eff2."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-29T21:02:20Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T20:55:30Z",
              "findings": {
                "test": 11,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 10
              },
              "route": "remediation",
              "note": "The code review has no finding, and all 1007 tests that ran passed, in 141 classes. The eleven findings, one of them minor, all ask for work on the tests: ready-made parts combined with inherited settings, with siblings and with other faults; guarantees that only the documentation states; and clearer names."
            }
          ]
        },
        {
          "since": "2026-12-29T21:06:08Z",
          "ended": "2026-12-29T21:17:14Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T21:17:14Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The threads now close the same 10,000 seals in order, 100 times over, so they meet: a seal that is not atomic was noticed in 20 of 20 runs, and the real one never failed. The sentence of the as-built record is corrected, and consequences.md gives 19 classes and 117 cases. No test count changed, and no code outside the tests; the module's check passes with 984 tests in 140 classes. The branch is at b1a925b.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-29T21:06:08Z",
                "finished": "2026-12-29T21:17:14Z",
                "report": "The threads now close the same 10,000 seals in order, 100 times over, so they meet: a seal that is not atomic was noticed in 20 of 20 runs, and the real one never failed. The sentence of the as-built record is corrected, and consequences.md gives 19 classes and 117 cases. No test count changed, and no code outside the tests; the module's check passes with 984 tests in 140 classes. The branch is at b1a925b."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-29T21:17:14Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T21:06:08Z",
              "findings": {
                "test": 0,
                "code": 2
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "note": "The test audit is clean, and all eleven earlier findings are closed. The code review asks for two things, neither in the main code: the case in which many threads close one seal rarely notices a seal that is not atomic, and one sentence of the as-built record is not true of two gating cases. All 1024 tests that ran passed, in 143 classes."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-29T21:18:53Z",
          "ended": "2026-12-29T22:38:49Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-29T22:36:34Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-29T21:19:47Z",
                "finished": "2026-12-29T21:35:43Z",
                "report": "The branch was brought up to date with main, and the 1,024 tests of the three modules passed again on it. The documentation check found 11 points over two passes. Three do not hold against the design, and the rest are being applied."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-29T21:35:43Z",
                "finished": "2026-12-29T21:51:01Z",
                "report": "The comments and the KDoc are corrected, with no code changed. The module's checks pass, and the API reference is generated with no warning."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-29T21:51:01Z",
                "report": "The comments and the KDoc are corrected, with no code changed. The module's checks pass, and the API reference is generated with no warning."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-29T21:51:01Z",
                "finished": "2026-12-29T22:16:43Z",
                "report": "The as-built record names four deviations from the plan, and no open point is left. The five dated notes stand in the three earlier documents. The README, the CHANGELOG and CONTRIBUTING already describe what was built."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-29T22:16:43Z",
                "report": "The as-built record names four deviations from the plan, and no open point is left. The five dated notes stand in the three earlier documents. The README, the CHANGELOG and CONTRIBUTING already describe what was built."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-29T22:16:43Z",
                "finished": "2026-12-29T22:31:43Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-29T22:31:43Z",
                "finished": "2026-12-29T22:36:34Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-29T22:38:49Z",
          "ended": "2026-12-29T22:39:43Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-29T22:38:49Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-29T22:39:43Z",
          "ended": "2026-12-29T22:53:46Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-29T22:48:39Z"
          },
          "detail": "Landed in PR #138."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T20:55:30Z",
        "findings": {
          "test": 11,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 10
        },
        "route": "remediation",
        "note": "The code review has no finding, and all 1007 tests that ran passed, in 141 classes. The eleven findings, one of them minor, all ask for work on the tests: ready-made parts combined with inherited settings, with siblings and with other faults; guarantees that only the documentation states; and clearer names."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T21:06:08Z",
        "findings": {
          "test": 0,
          "code": 2
        },
        "severity": {
          "minor": 0,
          "other": 2
        },
        "route": "remediation",
        "note": "The test audit is clean, and all eleven earlier findings are closed. The code review asks for two things, neither in the main code: the case in which many threads close one seal rarely notices a seal that is not atomic, and one sentence of the as-built record is not true of two gating cases. All 1024 tests that ran passed, in 143 classes."
      },
      {
        "pass": 3,
        "verdict": "approved",
        "date": "2026-12-29",
        "at": "2026-12-29T21:18:53Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "note": "Neither the test audit nor the code review has a finding. The seal case failed in 20 of 20 runs against each of two seals that are not atomic, and never against the real one. All 1024 tests of the changed module and the two that depend on it passed, in 143 classes."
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
        "since": "2026-12-29T06:07:52Z",
        "ended": "2026-12-29T16:06:35Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-12-29T18:04:05Z",
        "ended": "2026-12-29T20:25:00Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-29T21:19:47Z",
          "finished": "2026-12-29T21:35:43Z",
          "report": "The branch was brought up to date with main, and the 1,024 tests of the three modules passed again on it. The documentation check found 11 points over two passes. Three do not hold against the design, and the rest are being applied."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-29T21:35:43Z",
          "finished": "2026-12-29T21:51:01Z",
          "report": "The comments and the KDoc are corrected, with no code changed. The module's checks pass, and the API reference is generated with no warning."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-29T21:51:01Z",
          "report": "The comments and the KDoc are corrected, with no code changed. The module's checks pass, and the API reference is generated with no warning."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-29T21:51:01Z",
          "finished": "2026-12-29T22:16:43Z",
          "report": "The as-built record names four deviations from the plan, and no open point is left. The five dated notes stand in the three earlier documents. The README, the CHANGELOG and CONTRIBUTING already describe what was built."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-29T22:16:43Z",
          "report": "The as-built record names four deviations from the plan, and no open point is left. The five dated notes stand in the three earlier documents. The README, the CHANGELOG and CONTRIBUTING already describe what was built."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T22:16:43Z",
          "finished": "2026-12-29T22:31:43Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T22:31:43Z",
          "finished": "2026-12-29T22:36:34Z"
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
      "note": "written on this board at sized from #5's findings on the old command kinds, on two ways to define a command, on access and on testing without Discord, and architecture §2.1, with this unit's row in §13.1; the README, the changelog and the ABI dump are read as #110 left them"
    },
    {
      "column": "considered",
      "label": "Architecture final, in #5's run",
      "date": "2026-12-28",
      "ref": "../architecture.md",
      "note": "the options #5's architecture weighed for this unit: §7.2, §7.5 and §7.8, its non-goals (§4), its alternatives (§12) and its settled considerations on the spelling of `add` and on the old base's dropped jobs (§15), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "eight stages, from the shared words and the access to one that proves the module and the API reference, with the consequences; the plan adds the options it weighed on the words, a second access on one node, the contexts' marker, the settings and the scopes, the name `plugin`, a build from inside a block, a violation's path, kind and place, a lookup by path, the tests, a row for logging, and the locale and JDA's event"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-29",
      "ref": "PR #138",
      "note": "merged as 30b90ac"
    }
  ],
  "trail": [
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (What a group's visibility and acknowledgement do for its subcommands)"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The slice holds on the current code and on the first command unit as built; the plan differs from the phase design in that an acknowledgement is a setting of a leaf alone, and a problem of no command names no path."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full: six stages, a listing for each main file, and 97 test cases in 17 classes."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check corrected the plan in place: a block that builds the definition itself is now refused, the largest stage became two, repeated options are reported in the order declared, and the tree prints `CommandTree(commands=2)`; its listings and 100 test cases compile and run outside the repository's build, which has not run yet."
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Open point resolved: A contribution whose block builds the definition itself was left out of the tree without an error",
      "ref": "plan.md#57-contributions-and-the-builder"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — `consequences.md` records that nothing is published and no other module changes, what each later unit takes, who brings the locale and JDA's event to a context, the known gaps, what settles each assumption, and the follow-ups."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Branch `feat/issue-111-command-definition` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Halted at implementation: waiting on you (the implementation of the plan)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s1 done; s2 current: What a handler receives"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s2 done; s3 current: Definitions into a tree"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s3 done; s4 current: The rules"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s4 done; s5 current: Ready-made parts"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s5 done; s6 current: Smoke, surface and texts"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s6 done; s7 current: Documents"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s7 done; s8 current: Proof"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: changes requested, 11 findings (1 minor, 10 other; 11 test)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Correction: 1 stage done; Quality Review 2 current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: changes requested, 2 findings (2 other; 2 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: approved"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landed in PR #138, merge 30b90ac",
      "ref": "PR #138"
    }
  ],
  "rows": [
    {
      "id": "shared-vocabulary",
      "group": "Code",
      "name": "The shared vocabulary",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command`",
      "gap": {
        "kind": "missing",
        "summary": "No type names a command or one use of it. The old library knows a command by a word in a map, flattens a slash call and a typed message into the same words, and takes a server for granted. Core holds the options of a command and nothing yet that says which command was run, in which form, or where.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:41` — a slash call becomes a name and a list of words, as a typed message does",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:296` — a call with no server fails: `event.guild!!`",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:290` — the \"deferral\" is stored and not sent, and no command can state how it is acknowledged"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#faults"
      },
      "options": [
        {
          "id": "closed-protocol-types",
          "name": "`CommandPath`, `Invocation`, `InvocationLocation`, `Visibility` and `Acknowledgement` in one package below every other of the command model",
          "verdict": "accepted",
          "why": "`Invocation`, `InvocationLocation` and `Acknowledgement` are sealed, since the dispatcher exhausts each, and `Visibility` is an enum, since Discord has two. With the vocabulary below everything, the packages have no cycle.",
          "source": "../architecture.md §10 · §5.2",
          "link": "../architecture.md#10-extension-and-stability"
        },
        {
          "id": "grammar-in-the-path",
          "name": "A check of Discord's name pattern in `CommandPath`",
          "verdict": "declined",
          "why": "The pattern is one of Discord's rules, which #113 adds to the freeze, where every problem is reported at once.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-shared-vocabulary"
        },
        {
          "id": "what-triggered-a-typed-command",
          "name": "What triggered a typed command, kept on `Invocation.Typed`",
          "verdict": "declined",
          "why": "Nothing a handler does depends on it.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-shared-vocabulary"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CommandPath`, `Invocation`, `InvocationLocation`, `Visibility` and `Acknowledgement` stand in `com.spartanlabs.bottools.command`.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "c8163471f6c3"
            }
          },
          {
            "text": "A `CommandPath` has one word or more by its constructor.",
            "ref": "plan.md#52-the-shared-vocabulary",
            "excerpt": {
              "ref": "plan.md#52-the-shared-vocabulary",
              "heading": "5.2 The shared vocabulary",
              "paragraph": "`CommandPath(command, vararg below)` has one word or more by its constructor. It checks no grammar: Discord's pattern for a name is a rule of #113. Equality is by the words, so `CommandPath(\"a b\")` is not `CommandPath(\"a\", \"b\")`, though both print `a b`. Adding a word is internal. · `Invocation`: `Slash`, `Typed`, `UserMenu`, `MessageMenu`. All four stand from the start, because a kind added to a sealed type later breaks an exhaustive `when`. `Typed` does not say what triggered it: nothing a handler does depends on that. · `InvocationLocation`: `Guild(guild, channel)` or …",
              "hash": "45c18b6fbc76"
            }
          },
          {
            "text": "A `CommandPath` checks no name, because Discord's pattern for one is a rule of #113.",
            "ref": "plan.md#52-the-shared-vocabulary",
            "excerpt": {
              "ref": "plan.md#52-the-shared-vocabulary",
              "heading": "5.2 The shared vocabulary",
              "paragraph": "`CommandPath(command, vararg below)` has one word or more by its constructor. It checks no grammar: Discord's pattern for a name is a rule of #113. Equality is by the words, so `CommandPath(\"a b\")` is not `CommandPath(\"a\", \"b\")`, though both print `a b`. Adding a word is internal. · `Invocation`: `Slash`, `Typed`, `UserMenu`, `MessageMenu`. All four stand from the start, because a kind added to a sealed type later breaks an exhaustive `when`. `Typed` does not say what triggered it: nothing a handler does depends on that. · `InvocationLocation`: `Guild(guild, channel)` or …",
              "hash": "45c18b6fbc76"
            }
          },
          {
            "text": "`Invocation` has all four of its kinds from the start, so that no later one breaks an exhaustive `when`.",
            "ref": "plan.md#52-the-shared-vocabulary",
            "excerpt": {
              "ref": "plan.md#52-the-shared-vocabulary",
              "heading": "5.2 The shared vocabulary",
              "paragraph": "`CommandPath(command, vararg below)` has one word or more by its constructor. It checks no grammar: Discord's pattern for a name is a rule of #113. Equality is by the words, so `CommandPath(\"a b\")` is not `CommandPath(\"a\", \"b\")`, though both print `a b`. Adding a word is internal. · `Invocation`: `Slash`, `Typed`, `UserMenu`, `MessageMenu`. All four stand from the start, because a kind added to a sealed type later breaks an exhaustive `when`. `Typed` does not say what triggered it: nothing a handler does depends on that. · `InvocationLocation`: `Guild(guild, channel)` or …",
              "hash": "45c18b6fbc76"
            }
          },
          {
            "text": "`Acknowledgement.Automatic` takes a deadline that may be left out, which means the bot's own.",
            "ref": "plan.md#52-the-shared-vocabulary",
            "excerpt": {
              "ref": "plan.md#52-the-shared-vocabulary",
              "heading": "5.2 The shared vocabulary",
              "paragraph": "`CommandPath(command, vararg below)` has one word or more by its constructor. It checks no grammar: Discord's pattern for a name is a rule of #113. Equality is by the words, so `CommandPath(\"a b\")` is not `CommandPath(\"a\", \"b\")`, though both print `a b`. Adding a word is internal. · `Invocation`: `Slash`, `Typed`, `UserMenu`, `MessageMenu`. All four stand from the start, because a kind added to a sealed type later breaks an exhaustive `when`. `Typed` does not say what triggered it: nothing a handler does depends on that. · `InvocationLocation`: `Guild(guild, channel)` or …",
              "hash": "45c18b6fbc76"
            }
          }
        ],
        "defense": "Every later part of the command model names a command, or one use of it, in these words, so they stand below everything else and use only the ids. `Invocation` has the two menus before anything makes one, because a kind added to a sealed type later breaks each `when` that lists them all.",
        "steps": [
          {
            "id": "s1.words",
            "what": "Add `CommandPath`, `Invocation`, `InvocationLocation`, `Visibility` and `Acknowledgement`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/CommandPath.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/Invocation.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/InvocationLocation.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/Visibility.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/Acknowledgement.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-commandcommandpathkt"
          },
          {
            "id": "s1.tests",
            "what": "Test the words of a path, the places, the deadline of an automatic acknowledgement, and the equality and the text of each.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/CommandPathTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/InvocationLocationTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/AcknowledgementTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#commandpathtest-5-cases-s1"
          }
        ],
        "tests": [
          "component — `CommandPathTest` (new, 5 cases): the words in order, equality by them, the text, and that a path cannot be changed",
          "component — `InvocationLocationTest` (new, 3 cases): what each place holds, its equality and its text",
          "component — `AcknowledgementTest` (new, 3 cases): the deadline that may be left out, equality and texts"
        ],
        "risks": [
          "The names and the package are fixed for good at the first release",
          "`CommandPath(\"a b\")` and `CommandPath(\"a\", \"b\")` are two paths that print alike",
          "A name that Discord refuses goes unnoticed until #113 reports it"
        ],
        "source": "plan.md §5.2, §6.2 to §6.6, §8.3, §9",
        "link": "plan.md#52-the-shared-vocabulary"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The five types were built in `com.spartanlabs.bottools.command`, each in a file of its own.",
            "state": "as-planned"
          },
          {
            "text": "The constructor of `CommandPath` takes one name and any number below it, so no path is empty. Its list of words cannot be changed.",
            "state": "as-planned"
          },
          {
            "text": "The words are taken as they are given, and nothing checks them against Discord's pattern.",
            "state": "as-planned"
          },
          {
            "text": "`Invocation` was built as a sealed type with `Slash`, `Typed`, `UserMenu` and `MessageMenu`.",
            "state": "as-planned"
          },
          {
            "text": "`Automatic` was built with `after`, which is `null` where no deadline is stated and then means the bot's own.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "access-value",
      "group": "Code",
      "name": "`Access`, what a definition declares",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.access`",
      "gap": {
        "kind": "missing",
        "summary": "A command cannot say who may run it. The old library checks no permission anywhere, so a command that hands out roles is open to everyone who can type it.",
        "evidence": [
          "`../research/old-archetypes-and-blast-radius.md:132` — no permission is checked anywhere",
          "`legacy/src/main/kotlin/bottools/plugins/reactionroles/AddReactionRole.kt:20` — the handler ties a role to a reaction and asks nothing about the member"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#faults"
      },
      "options": [
        {
          "id": "final-class-two-levels",
          "name": "A final class with the values `Everyone`, `Manager` and `Administrator`, and `locked()` for what a server's administrators may not loosen",
          "verdict": "accepted",
          "why": "A node's access is its own combined with every ancestor's: the stricter level, and locked when any of them is. No part and no subcommand opens what encloses it.",
          "source": "../architecture.md §7.5",
          "link": "../architecture.md#75-access"
        },
        {
          "id": "enum-or-sealed",
          "name": "`Access` as an `enum` or a sealed type",
          "verdict": "declined",
          "why": "A `when` over either can be exhaustive with no `else`, so a later value breaks a consumer's build.",
          "wins": "a vocabulary that can never grow",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "permission-set",
          "name": "A definition that requires another Discord permission, such as Ban Members, as its access",
          "verdict": "declined",
          "why": "The two levels are the whole vocabulary of a definition. Such a condition is a check, which can only narrow. Whether a definition may require one is left to the later permission system.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "own-rule-as-access",
          "name": "A consumer's own rule as an `Access` value",
          "verdict": "declined",
          "why": "A later permission system could neither compare such a value nor loosen it.",
          "source": "../research/command-access.md §6",
          "link": "../research/command-access.md#what-a-definition-declares"
        },
        {
          "id": "last-access-holds",
          "name": "The last statement of an access on a node holds, as it does for its other settings",
          "verdict": "declined",
          "why": "A later statement could then open what an earlier one closed.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-access-as-a-declared-value"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`Access` is a final class with three values: `Everyone`, `Manager` and `Administrator`.",
            "ref": "plan.md#53-access-as-a-declared-value",
            "excerpt": {
              "ref": "plan.md#53-access-as-a-declared-value",
              "heading": "5.3 Access as a declared value",
              "paragraph": "`Access` is a final class with a private constructor, so that a level added later breaks no `when`. The three values are properties of its companion, in PascalCase, as a definition reads them: `Access.Manager.locked()`.",
              "hash": "00d33018cc71"
            }
          },
          {
            "text": "`locked()` gives a new value of the same level, which a server cannot loosen.",
            "ref": "plan.md#53-access-as-a-declared-value",
            "excerpt": {
              "ref": "plan.md#53-access-as-a-declared-value",
              "heading": "5.3 Access as a declared value",
              "paragraph": "`Access` is a final class with a private constructor, so that a level added later breaks no `when`. The three values are properties of its companion, in PascalCase, as a definition reads them: `Access.Manager.locked()`.",
              "hash": "00d33018cc71"
            }
          },
          {
            "text": "An access combines with every access above it into the stricter level, locked when any of them is.",
            "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
            "excerpt": {
              "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
              "heading": "5.5 The scopes and a node's settings",
              "paragraph": "`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on `LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.",
              "hash": "10811ee779a9"
            }
          },
          {
            "text": "A second statement on one node combines in the same way, so no later statement opens what is closed.",
            "ref": "plan.md#53-access-as-a-declared-value",
            "excerpt": {
              "ref": "plan.md#53-access-as-a-declared-value",
              "heading": "5.3 Access as a declared value",
              "paragraph": "`Access` is a final class with a private constructor, so that a level added later breaks no `when`. The three values are properties of its companion, in PascalCase, as a definition reads them: `Access.Manager.locked()`.",
              "hash": "00d33018cc71"
            }
          },
          {
            "text": "The level and the lock stay internal until something needs to read them.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "b1559e6a5460"
            }
          }
        ],
        "defense": "One rule of combination serves an access stated above a command and a second statement on the command itself. It gives the same in either order, so where a restriction is written never weakens it. The private constructor lets a level be added later without breaking a `when`.",
        "steps": [
          {
            "id": "s1.access",
            "what": "Add `Access` with its three values, `locked()`, and the internal level, lock and combination.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#67-commandaccessaccesskt"
          },
          {
            "id": "s1.tests",
            "what": "Test locking, equality and the texts, and the combination of every ordered pair.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/access/AccessCombinationDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#accesscombinationdeterministictest-2-cases-s1"
          }
        ],
        "tests": [
          "component — `AccessTest` (new, 3 cases): locking gives a new value, equality by level and lock, and the texts",
          "deterministic — `AccessCombinationDeterministicTest` (new, 2 cases): all 36 ordered pairs of the six accesses against a written table",
          "component — `NodeSettingsTest` (new, shared): an access through two groups, and one stated twice on a leaf"
        ],
        "risks": [
          "An access is only declared here: nothing decides who may run a command until #114",
          "`Everyone.locked()` is allowed, and locks whatever it is combined with"
        ],
        "source": "plan.md §5.3, §5.5, §6.7, §8.3, §8.4, §9",
        "link": "plan.md#53-access-as-a-declared-value"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`Access` was built as a final class with a private constructor, and its three values stand on its companion.",
            "state": "as-planned"
          },
          {
            "text": "`locked()` was built to give a new, locked value of the same level, and the value it is called on stays as it was.",
            "state": "as-planned"
          },
          {
            "text": "Each node's access was combined with that of the group above it, down from the top. A test through two groups shows that nothing below opens what is closed above.",
            "state": "as-planned"
          },
          {
            "text": "A second `access` call on a node combines with the first, and gives the same in either order.",
            "state": "as-planned"
          },
          {
            "text": "The level, the lock and the combination were built as internal members.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "command-context",
      "group": "Code",
      "name": "The context a handler receives",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.context`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing holds one invocation. The old command keeps the server, the member, the channel and the arguments of the running call in its own fields, so two calls at once overwrite each other. The typed option keys exist, and nothing reads a value by one.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:64` — the server, and the member, the channel and the message below it, are fields of the command",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:365` — an option is read by its name from the last slash event, which throws where there was none",
          "`../research/old-archetypes-and-blast-radius.md:115` — one instance for a name holds all of it"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#state-of-one-invocation-kept-on-the-shared-instance"
      },
      "options": [
        {
          "id": "context-per-invocation",
          "name": "`CommandContext`, made for each event and never shared, and `GuildCommandContext`, whose server is always there",
          "verdict": "accepted",
          "why": "It is all a handler is given, so one definition serves invocations that run at the same time. Implementing either needs an opt-in, so a later unit can add members.",
          "source": "../architecture.md §7.8",
          "link": "../architecture.md#78-the-context-and-its-replies"
        },
        {
          "id": "live-entities",
          "name": "The invoker's live `Member` and `Guild` objects on the context",
          "verdict": "declined",
          "why": "The context carries ids, which every port takes. A live JDA entity cannot be made without a connection, so a context that held one could not be faked.",
          "source": "../architecture.md §9.3",
          "link": "../architecture.md#93-the-old-command-kinds"
        },
        {
          "id": "mentioned-members",
          "name": "The list of the members a message mentions, carried as ids",
          "verdict": "declined",
          "why": "The context would gain a member that no planned command reads.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "context-parameter",
          "name": "A handler type with a Kotlin context parameter",
          "verdict": "declined",
          "why": "No public signature of the library uses one: adding one to a published function later changes its signature, and parts of the feature are still experimental.",
          "source": "../../research/idiomatic-kotlin-api-shape.md F2",
          "link": "../../research/idiomatic-kotlin-api-shape.md#f2-handler-signature-receiver-parameter-or-context-parameter-consensus-on-facts"
        },
        {
          "id": "contexts-without-the-marker",
          "name": "The two contexts without the builder's marker",
          "verdict": "declined",
          "why": "The members of the outer builder would then resolve inside a handler.",
          "source": "plan.md §2.2, §5.4",
          "link": "plan.md#54-what-a-handler-receives"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CommandContext` has the members that name one invocation and read its options, and no others.",
            "ref": "plan.md#54-what-a-handler-receives",
            "excerpt": {
              "ref": "plan.md#54-what-a-handler-receives",
              "heading": "5.4 What a handler receives",
              "paragraph": "`CommandContext` names one invocation and reads its options:",
              "hash": "835337e28a84"
            }
          },
          {
            "text": "`GuildCommandContext` narrows the place to a server's channel, so its server is always there.",
            "ref": "plan.md#54-what-a-handler-receives",
            "excerpt": {
              "ref": "plan.md#54-what-a-handler-receives",
              "heading": "5.4 What a handler receives",
              "paragraph": "`CommandContext` names one invocation and reads its options:",
              "hash": "835337e28a84"
            }
          },
          {
            "text": "An absent optional value is a failed `Result` that holds `ArgumentError.Missing`.",
            "ref": "plan.md#54-what-a-handler-receives",
            "excerpt": {
              "ref": "plan.md#54-what-a-handler-receives",
              "heading": "5.4 What a handler receives",
              "paragraph": "`CommandContext` names one invocation and reads its options:",
              "hash": "835337e28a84"
            }
          },
          {
            "text": "Reading an option the command does not declare throws `IllegalArgumentException`.",
            "ref": "plan.md#54-what-a-handler-receives",
            "excerpt": {
              "ref": "plan.md#54-what-a-handler-receives",
              "heading": "5.4 What a handler receives",
              "paragraph": "`CommandContext` names one invocation and reads its options:",
              "hash": "835337e28a84"
            }
          },
          {
            "text": "Implementing either context needs the opt-in of `ExperimentalForInheritanceBotToolsApi`, because members are added later.",
            "ref": "plan.md#54-what-a-handler-receives",
            "excerpt": {
              "ref": "plan.md#54-what-a-handler-receives",
              "heading": "5.4 What a handler receives",
              "paragraph": "`CommandContext` names one invocation and reads its options:",
              "hash": "835337e28a84"
            }
          },
          {
            "text": "Both contexts carry the builder's marker, so a handler does not reach its leaf's scope by accident.",
            "ref": "plan.md#54-what-a-handler-receives",
            "excerpt": {
              "ref": "plan.md#54-what-a-handler-receives",
              "heading": "5.4 What a handler receives",
              "paragraph": "`CommandContext` names one invocation and reads its options:",
              "hash": "835337e28a84"
            }
          }
        ],
        "defense": "A handler reads its options by the keys the command declared, so the type of a key says whether a value may be absent. An invocation with a faulty argument never reaches a handler, which is why a required option is read as a plain value. The opt-in keeps both contexts free to gain members.",
        "steps": [
          {
            "id": "s2.contexts",
            "what": "Add `CommandContext` and `GuildCommandContext`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/context/CommandContext.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/context/GuildCommandContext.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#68-commandcontextcommandcontextkt"
          },
          {
            "id": "s2.arguments",
            "what": "Add the internal `BoundArguments`, the one holder of the bound values, keyed by the option itself.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/context/BoundArguments.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#610-commandcontextboundargumentskt"
          },
          {
            "id": "s2.tests",
            "what": "Test the reads of a value, and that implementing a context needs the opt-in.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/context/BoundArgumentsTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/context/CommandContextGateTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#boundargumentstest-5-cases-s2"
          }
        ],
        "tests": [
          "component — `BoundArgumentsTest` (new, 5 cases): a required, a given and an absent value, an option not declared, and two options declared alike",
          "component — `CommandContextGateTest` (new, 1 case): the opt-in on both contexts, read from the class files"
        ],
        "risks": [
          "A handler can still name its leaf's scope, as `this@leaf.add(…)`: it compiles, and throws when it runs",
          "A function that takes the steps of a handler has to keep the handler's own context type, or a step in a server-only leaf cannot read the server",
          "An application's own context cannot make an `ArgumentError.Missing`, whose constructor is internal, until the test fixtures are published (#17)"
        ],
        "source": "plan.md §5.4, §5.13, §6.8 to §6.10, §8.3, §12",
        "link": "plan.md#54-what-a-handler-receives"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`CommandContext` was built with its eight members: `invocation`, `invoker`, `location`, `path`, `invokedAs`, `plugin`, and the two reads of an option.",
            "state": "as-planned"
          },
          {
            "text": "`GuildCommandContext` was built to give its `location` as a server's channel, and it adds nothing else.",
            "state": "as-planned"
          },
          {
            "text": "`optional` gives a failed `Result` that holds `ArgumentError.Missing` where the value is absent. A test shows that it names the option.",
            "state": "as-planned"
          },
          {
            "text": "The internal `BoundArguments` holds the values and throws `IllegalArgumentException`, with the option's name, for an option that is not declared.",
            "state": "as-planned"
          },
          {
            "text": "Both contexts were built behind the opt-in. A test reads it from their class files.",
            "state": "as-planned"
          },
          {
            "text": "The marker was put on `CommandContext`, from which `GuildCommandContext` takes it. A test reads it from the class file.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "builder-scopes",
      "group": "Code",
      "name": "The builder's scopes over one description",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`, `com.spartanlabs.bottools.annotation`",
      "gap": {
        "kind": "missing",
        "summary": "There is no way to declare a command. The old ones are mutable objects: a child enters itself in its parent while it is constructed, and the base reads a subclass's texts before the subclass has set them, so slash descriptions come out wrong.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:10` — a child adds itself to its parent from its own `init`",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:120` — the base's `init` reads the open `helpMessage` and `description`",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:89` — the children are a public map that can change at any time"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#faults"
      },
      "options": [
        {
          "id": "one-writer",
          "name": "The builder's scope as the only writer of one internal description, with `CommandScope`, `GroupScope` and `LeafScope` under the marker `BotToolsDsl`",
          "verdict": "accepted",
          "why": "The command classes of the next unit write through the same functions. A node's settings are one type for both styles, so an attribute added later reaches both at once.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-definitions"
        },
        {
          "id": "builder-makes-instances",
          "name": "A builder that makes class instances",
          "verdict": "declined",
          "why": "Every builder block becomes an anonymous subclass under the class style's rules of initialisation, and the tree is made of objects a consumer can extend.",
          "wins": "a class style that is the only public one",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "public-third-model",
          "name": "A public third model that both styles translate into",
          "verdict": "declined",
          "why": "It is a third surface to document, test and keep compatible.",
          "wins": "a third style, such as annotations, that needs a programmatic target",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "mirrored-apis",
          "name": "Two public ways to define a command, kept alike by hand",
          "verdict": "declined",
          "why": "Projects that mirror two public APIs by hand lose operations in one of them, and every new operation is written twice.",
          "source": "../research/two-definition-styles.md F2",
          "link": "../research/two-definition-styles.md#f2-where-two-styles-drifted-apart-practice-several-independent-instances"
        },
        {
          "id": "marker-on-classes-and-parts",
          "name": "The builder's marker on a command class or on `CommandPart` too",
          "verdict": "declined",
          "why": "A builder block written inside a class then no longer reaches the class's own members, its collaborators among them.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-definitions"
        },
        {
          "id": "one-settings-type",
          "name": "One settings type for a group and a leaf, the acknowledgement included",
          "verdict": "declined",
          "why": "An acknowledgement is how one handler answers Discord's deadline, and a group has no handler.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-scopes-and-a-nodes-settings"
        },
        {
          "id": "settings-as-properties",
          "name": "A node's settings as properties",
          "verdict": "declined",
          "why": "A statement can combine with the one before it and can be refused after the freeze, and nothing has a use for reading a half-written definition.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-scopes-and-a-nodes-settings"
        },
        {
          "id": "sealed-scopes",
          "name": "The scopes and the settings as sealed interfaces",
          "verdict": "declined",
          "why": "A decorator by delegation would not be possible. With the opt-in it is, and members can still be added.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-scopes-and-a-nodes-settings"
        },
        {
          "id": "visibility-of-the-whole-tree",
          "name": "A default visibility for a whole tree",
          "verdict": "declined",
          "why": "It can be added later without a break.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A node's settings are written as calls: `help`, `visibility`, `access` and, on a leaf, `acknowledgement`.",
            "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
            "excerpt": {
              "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
              "heading": "5.5 The scopes and a node's settings",
              "paragraph": "`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on `LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.",
              "hash": "10811ee779a9"
            }
          },
          {
            "text": "An acknowledgement is a leaf's alone, and stating one on a group does not compile.",
            "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
            "excerpt": {
              "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
              "heading": "5.5 The scopes and a node's settings",
              "paragraph": "`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on `LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.",
              "hash": "10811ee779a9"
            }
          },
          {
            "text": "Two settings types hold what a node can state: `NodeSettings` for every node, and `LeafSettings`, which extends it, for a leaf.",
            "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
            "excerpt": {
              "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
              "heading": "5.5 The scopes and a node's settings",
              "paragraph": "`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on `LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.",
              "hash": "10811ee779a9"
            }
          },
          {
            "text": "A visibility holds for the commands below until one states its own, and is public where none does.",
            "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
            "excerpt": {
              "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
              "heading": "5.5 The scopes and a node's settings",
              "paragraph": "`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on `LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.",
              "hash": "10811ee779a9"
            }
          },
          {
            "text": "Of help, visibility and acknowledgement, the last statement on a node holds.",
            "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
            "excerpt": {
              "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
              "heading": "5.5 The scopes and a node's settings",
              "paragraph": "`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on `LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.",
              "hash": "10811ee779a9"
            }
          },
          {
            "text": "`guildLeaf` declares a server-only leaf, whose handler gets a `GuildCommandContext`.",
            "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
            "excerpt": {
              "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
              "heading": "5.5 The scopes and a node's settings",
              "paragraph": "`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on `LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.",
              "hash": "10811ee779a9"
            }
          },
          {
            "text": "The scopes and the settings are open interfaces that need an opt-in to implement.",
            "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
            "excerpt": {
              "ref": "plan.md#55-the-scopes-and-a-nodes-settings",
              "heading": "5.5 The scopes and a node's settings",
              "paragraph": "`guildLeaf` gives its handler a `GuildCommandContext`. The `out` of `LeafScope<out C>` lets a helper on `LeafScope<CommandContext>` serve a server-only leaf too, which stays server-only.",
              "hash": "10811ee779a9"
            }
          }
        ],
        "defense": "What a leaf alone can state has a type of its own, so an acknowledgement on a group is an error of the compiler and not of the freeze. A block only records, which leaves every judgement to one place. Each settings type serves both ways of writing a command, so an attribute added later reaches both at once.",
        "steps": [
          {
            "id": "s1.marker",
            "what": "Add the marker `BotToolsDsl`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/BotToolsDsl.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-annotationbottoolsdslkt"
          },
          {
            "id": "s3.scopes",
            "what": "Add the scopes and the two settings types.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandScope.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/NodeSettings.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafScope.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#611-commanddefinitioncommandscopekt"
          },
          {
            "id": "s3.records",
            "what": "Add the records behind them: what a node stated, what a scope declared, and a leaf's handler.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/SettingsRecords.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/LeafFunction.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#622-commanddefinitiondeclarationskt"
          },
          {
            "id": "s3.tests",
            "what": "Test what a declaration records and what holds at a node.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandScopeTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/NodeSettingsTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#commandscopetest-6-cases-s3"
          },
          {
            "id": "s6.surface",
            "what": "Test the opt-ins, the marker and where an acknowledgement can be stated.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionSurfaceTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#definitionsurfacetest-3-cases-s6"
          }
        ],
        "tests": [
          "component — `CommandScopeTest` (new, 6 cases): order, paths, options, blocks that run at once, and both kinds of leaf",
          "component — `NodeSettingsTest` (new, 8 cases): what holds at a node, from its own statements and from those above it",
          "component — `DefinitionSurfaceTest` (new, 3 cases): the opt-ins and the marker read from the class files, and an acknowledgement on a leaf alone"
        ],
        "risks": [
          "Inside a builder block, the names of a scope's calls hide a class's own functions of the same signature",
          "Neither the compiler nor the ABI dump notices when an opt-in goes, so tests read it from the class files",
          "No test shows that a wrong call does not compile, such as an acknowledgement on a group: the types forbid each"
        ],
        "source": "plan.md §4, §5.5, §5.10, §6.11 to §6.13, §6.21 to §6.23, §8.3, §9",
        "link": "plan.md#55-the-scopes-and-a-nodes-settings"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The four settings were built as functions, and each throws once the definition is built.",
            "state": "as-planned"
          },
          {
            "text": "`acknowledgement` was built on `LeafSettings` alone. A test finds it on a leaf's types and on neither of a group's.",
            "state": "as-planned"
          },
          {
            "text": "`NodeSettings` was built with help, visibility and access, and `LeafSettings` extends it with the acknowledgement.",
            "state": "as-planned"
          },
          {
            "text": "The nearest statement of a visibility was made to hold below, and `PUBLIC` where there is none. A test goes through two groups.",
            "state": "as-planned"
          },
          {
            "text": "A later statement of the three replaces the one before it on the same node.",
            "state": "as-planned"
          },
          {
            "text": "`guildLeaf` was built beside `leaf`. A server-only leaf keeps its handler as one that runs in a server alone.",
            "state": "as-planned"
          },
          {
            "text": "The four scopes and the two settings types were built as interfaces behind the opt-in. A test reads it from the class files of all six.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "command-part",
      "group": "Code",
      "name": "`CommandPart` and `add`",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "A subcommand cannot be reused. An old child is constructed with its parent and reads the parent's fields, so it stands under one command alone, and the ready-made `get`, `set`, `enable` and `disable` are names with no behaviour.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:9` — the parent is a constructor argument of every child",
          "`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:11` — the server, the target and the channel are read from the parent",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:111` — `get`, `set`, `enable` and `disable`, each a name that groups aliases"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.2",
        "link": "../research/old-archetypes-and-blast-radius.md#subcommand-csubcommandkt9"
      },
      "options": [
        {
          "id": "part-as-a-value",
          "name": "A part as a value that declares fresh nodes each time it is added, with one mount operation, `add(part)`",
          "verdict": "accepted",
          "why": "It has no parent and no mutable state, and the arguments of its factory say what it acts on, so one part can sit under several parents. A command written as a class is itself a part.",
          "signature": "public fun interface CommandPart { public fun CommandScope.declare() }",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-definitions"
        },
        {
          "id": "node-with-a-parent",
          "name": "A shared node that knows its parent",
          "verdict": "declined",
          "why": "Adding it a second time rewrites the first one's parent.",
          "source": "../research/two-definition-styles.md §5",
          "link": "../research/two-definition-styles.md#5-pitfalls-and-regrets"
        },
        {
          "id": "plus-that-adds",
          "name": "`this + part`, the old library's spelling",
          "verdict": "declined",
          "why": "A `plus` that changes its receiver reads as making a new value, and it cannot return the option it registers, so options would need a second spelling.",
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
            "text": "`CommandPart` is a `fun interface` whose one function declares commands into a scope.",
            "ref": "plan.md#56-a-ready-made-part",
            "excerpt": {
              "ref": "plan.md#56-a-ready-made-part",
              "heading": "5.6 A ready-made part",
              "paragraph": "`add` only records the part. `build()` runs `declare`, once for each place the part is mounted in, so every mount has fresh nodes: one, several or none. Where a definition is refused for its depth, places can be left out: a part in a group at the third level does not run, since the content of that group is not looked at (§5.8), and parts nested too deep run only as far as the last point says. · The nodes stand where the part was mounted, in order, and belong to the contribution they are mounted in. A handler learns its path from its context. A part declares nodes and cannot state the settings …",
              "hash": "732ca1d2f2d2"
            }
          },
          {
            "text": "A part declares when the tree is built, once for each place it is mounted in, so every place has commands of its own.",
            "ref": "plan.md#56-a-ready-made-part",
            "excerpt": {
              "ref": "plan.md#56-a-ready-made-part",
              "heading": "5.6 A ready-made part",
              "paragraph": "`add` only records the part. `build()` runs `declare`, once for each place the part is mounted in, so every mount has fresh nodes: one, several or none. Where a definition is refused for its depth, places can be left out: a part in a group at the third level does not run, since the content of that group is not looked at (§5.8), and parts nested too deep run only as far as the last point says. · The nodes stand where the part was mounted, in order, and belong to the contribution they are mounted in. A handler learns its path from its context. A part declares nodes and cannot state the settings …",
              "hash": "732ca1d2f2d2"
            }
          },
          {
            "text": "Each run of a part has a scope of its own, which closes when the part returns.",
            "ref": "plan.md#56-a-ready-made-part",
            "excerpt": {
              "ref": "plan.md#56-a-ready-made-part",
              "heading": "5.6 A ready-made part",
              "paragraph": "`add` only records the part. `build()` runs `declare`, once for each place the part is mounted in, so every mount has fresh nodes: one, several or none. Where a definition is refused for its depth, places can be left out: a part in a group at the third level does not run, since the content of that group is not looked at (§5.8), and parts nested too deep run only as far as the last point says. · The nodes stand where the part was mounted, in order, and belong to the contribution they are mounted in. A handler learns its path from its context. A part declares nodes and cannot state the settings …",
              "hash": "732ca1d2f2d2"
            }
          },
          {
            "text": "A part cannot state the settings of the group it is mounted in.",
            "ref": "plan.md#56-a-ready-made-part",
            "excerpt": {
              "ref": "plan.md#56-a-ready-made-part",
              "heading": "5.6 A ready-made part",
              "paragraph": "`add` only records the part. `build()` runs `declare`, once for each place the part is mounted in, so every mount has fresh nodes: one, several or none. Where a definition is refused for its depth, places can be left out: a part in a group at the third level does not run, since the content of that group is not looked at (§5.8), and parts nested too deep run only as far as the last point says. · The nodes stand where the part was mounted, in order, and belong to the contribution they are mounted in. A handler learns its path from its context. A part declares nodes and cannot state the settings …",
              "hash": "732ca1d2f2d2"
            }
          },
          {
            "text": "Parts mounted directly in one another are followed 16 deep, and beyond that the outermost part is refused with one violation.",
            "ref": "plan.md#56-a-ready-made-part",
            "excerpt": {
              "ref": "plan.md#56-a-ready-made-part",
              "heading": "5.6 A ready-made part",
              "paragraph": "`add` only records the part. `build()` runs `declare`, once for each place the part is mounted in, so every mount has fresh nodes: one, several or none. Where a definition is refused for its depth, places can be left out: a part in a group at the third level does not run, since the content of that group is not looked at (§5.8), and parts nested too deep run only as far as the last point says. · The nodes stand where the part was mounted, in order, and belong to the contribution they are mounted in. A handler learns its path from its context. A part declares nodes and cannot state the settings …",
              "hash": "732ca1d2f2d2"
            }
          }
        ],
        "defense": "A part holds no parent and no node, so the same value can stand in any number of places. It runs when the tree is built, which gives each place commands of its own with their own paths. The bound on nesting stops a part that mounts itself, and the third level stops one that does so through a group.",
        "steps": [
          {
            "id": "s5.part",
            "what": "Add `CommandPart`, and `add` on `CommandScope`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandPart.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandScope.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#614-commanddefinitioncommandpartkt"
          },
          {
            "id": "s5.expansion",
            "what": "Run the mounted parts when the tree is built, each in a scope of its own, and bound how deep they nest.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Expansion.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#625-commanddefinitionexpansionkt"
          },
          {
            "id": "s5.tests",
            "what": "Test where a part's commands stand, when it declares, and what stops a part without an end.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandPartTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#commandparttest-14-cases-s5"
          }
        ],
        "tests": [
          "component — `CommandPartTest` (new, 14 cases): one part under two parents, a part written as a class, 16 and 17 nested parts, parts that mount themselves, and writes outside a part's own scope",
          "gating — `CommandDefinitionGatingTest` (new, shared): a definition with a part freezes to its paths"
        ],
        "risks": [
          "A `declare` that never returns is not bounded",
          "A part mounted in a group at the third level does not run, because that group's content is not looked at",
          "That no real definition nests 16 parts in one another is an assumption until the plugins and MagicBot write theirs"
        ],
        "source": "plan.md §3, §5.6, §6.14, §6.25, §8.3, §9",
        "link": "plan.md#56-a-ready-made-part"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`CommandPart` was built as a `fun interface` with the one function `declare`, and `add` on `CommandScope` mounts any number of parts.",
            "state": "as-planned"
          },
          {
            "text": "`add` only records a part, and `build()` runs it. A test counts no run before the build and one for each of two places after it.",
            "state": "as-planned"
          },
          {
            "text": "Each run was given a scope that closes when the part returns or throws. A write to a kept scope, or to one outside the part, throws `IllegalStateException`.",
            "state": "as-planned"
          },
          {
            "text": "The part's scope was built as a plain `CommandScope`, which has no settings.",
            "state": "as-planned"
          },
          {
            "text": "Sixteen nested parts pass and seventeen are refused with one violation. A part that mounts itself is refused the same way, and through a group of its own it stops at the third level.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "contributions",
      "group": "Code",
      "name": "`commandTree` and its contributions",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "No command says who declared it. An old plugin puts its commands into one global map by name, so nothing ties a command to its plugin, to that plugin's stored state or to a switch for it.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:135` — one map from a name to a command, for the whole bot",
          "`legacy/src/main/kotlin/bottools/plugins/Plugins.kt:20` — a plugin registers a command and leaves no trace of whose it is",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/PluginId.kt:29` — core has the name of a plugin, which no command carries yet"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#faults"
      },
      "options": [
        {
          "id": "owner-of-every-contribution",
          "name": "`commandTree { }` with a `CommandTreeBuilder` whose `contribute(owner)` takes the `PluginId` of a plugin, or of the application",
          "verdict": "accepted",
          "why": "Every node then knows the plugin that declared it: a command's stored state is keyed by that id, and the plugin's switch finds it.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-definitions"
        },
        {
          "id": "reserved-application-id",
          "name": "A reserved `PluginId` for an application's own commands",
          "verdict": "declined",
          "why": "The id shows in the dataset name of every erasure report, where a reserved word says nothing.",
          "wins": "several applications that share one store",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "parameter-named-owner",
          "name": "`owner` as the name of the parameter of `contribute`",
          "verdict": "declined",
          "why": "`plugin` is core's word for a `PluginId`, and an owner is a `KvOwner` there.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-contributions-and-the-builder"
        },
        {
          "id": "build-inside-a-block",
          "name": "A block that may build the definition itself",
          "verdict": "declined",
          "why": "The tree would then leave out what that block declares, without an error.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-contributions-and-the-builder"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every command is declared in a `contribute` block that names its plugin.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "c8163471f6c3"
            }
          },
          {
            "text": "One plugin may contribute more than once.",
            "ref": "plan.md#57-contributions-and-the-builder",
            "excerpt": {
              "ref": "plan.md#57-contributions-and-the-builder",
              "heading": "5.7 Contributions and the builder",
              "paragraph": "`CommandTreeBuilder(acknowledgement = Automatic())` has `contribute(plugin) { }` and `build()`. `commandTree(acknowledgement) { }` opens one, runs the block and builds. The bot runtime uses the class, since it calls `contribute` once for each plugin; a small bot or a test uses the function. · The mode given to the builder holds for every leaf that states none, so every leaf of a tree has a definite one. · The parameter and the property are `plugin`, core's word for a `PluginId` (`KvKey.plugin`): an `owner` is a `KvOwner` there. The phase design writes `contribute(owner)`; its names are …",
              "hash": "f19c8df4c82c"
            }
          },
          {
            "text": "`commandTree` opens a `CommandTreeBuilder`, runs its block and builds.",
            "ref": "plan.md#57-contributions-and-the-builder",
            "excerpt": {
              "ref": "plan.md#57-contributions-and-the-builder",
              "heading": "5.7 Contributions and the builder",
              "paragraph": "`CommandTreeBuilder(acknowledgement = Automatic())` has `contribute(plugin) { }` and `build()`. `commandTree(acknowledgement) { }` opens one, runs the block and builds. The bot runtime uses the class, since it calls `contribute` once for each plugin; a small bot or a test uses the function. · The mode given to the builder holds for every leaf that states none, so every leaf of a tree has a definite one. · The parameter and the property are `plugin`, core's word for a `PluginId` (`KvKey.plugin`): an `owner` is a `KvOwner` there. The phase design writes `contribute(owner)`; its names are …",
              "hash": "f19c8df4c82c"
            }
          },
          {
            "text": "`CommandTreeBuilder` is public too, for the bot runtime, which contributes once for each plugin.",
            "ref": "plan.md#57-contributions-and-the-builder",
            "excerpt": {
              "ref": "plan.md#57-contributions-and-the-builder",
              "heading": "5.7 Contributions and the builder",
              "paragraph": "`CommandTreeBuilder(acknowledgement = Automatic())` has `contribute(plugin) { }` and `build()`. `commandTree(acknowledgement) { }` opens one, runs the block and builds. The bot runtime uses the class, since it calls `contribute` once for each plugin; a small bot or a test uses the function. · The mode given to the builder holds for every leaf that states none, so every leaf of a tree has a definite one. · The parameter and the property are `plugin`, core's word for a `PluginId` (`KvKey.plugin`): an `owner` is a `KvOwner` there. The phase design writes `contribute(owner)`; its names are …",
              "hash": "f19c8df4c82c"
            }
          },
          {
            "text": "The acknowledgement given to the builder holds for every leaf that states none.",
            "ref": "plan.md#57-contributions-and-the-builder",
            "excerpt": {
              "ref": "plan.md#57-contributions-and-the-builder",
              "heading": "5.7 Contributions and the builder",
              "paragraph": "`CommandTreeBuilder(acknowledgement = Automatic())` has `contribute(plugin) { }` and `build()`. `commandTree(acknowledgement) { }` opens one, runs the block and builds. The bot runtime uses the class, since it calls `contribute` once for each plugin; a small bot or a test uses the function. · The mode given to the builder holds for every leaf that states none, so every leaf of a tree has a definite one. · The parameter and the property are `plugin`, core's word for a `PluginId` (`KvKey.plugin`): an `owner` is a `KvOwner` there. The phase design writes `contribute(owner)`; its names are …",
              "hash": "f19c8df4c82c"
            }
          },
          {
            "text": "A block that throws leaves nothing behind.",
            "ref": "plan.md#57-contributions-and-the-builder",
            "excerpt": {
              "ref": "plan.md#57-contributions-and-the-builder",
              "heading": "5.7 Contributions and the builder",
              "paragraph": "`CommandTreeBuilder(acknowledgement = Automatic())` has `contribute(plugin) { }` and `build()`. `commandTree(acknowledgement) { }` opens one, runs the block and builds. The bot runtime uses the class, since it calls `contribute` once for each plugin; a small bot or a test uses the function. · The mode given to the builder holds for every leaf that states none, so every leaf of a tree has a definite one. · The parameter and the property are `plugin`, core's word for a `PluginId` (`KvKey.plugin`): an `owner` is a `KvOwner` there. The phase design writes `contribute(owner)`; its names are …",
              "hash": "f19c8df4c82c"
            }
          },
          {
            "text": "A block that has built the definition itself is refused with `IllegalStateException`.",
            "ref": "plan.md#57-contributions-and-the-builder",
            "excerpt": {
              "ref": "plan.md#57-contributions-and-the-builder",
              "heading": "5.7 Contributions and the builder",
              "paragraph": "`CommandTreeBuilder(acknowledgement = Automatic())` has `contribute(plugin) { }` and `build()`. `commandTree(acknowledgement) { }` opens one, runs the block and builds. The bot runtime uses the class, since it calls `contribute` once for each plugin; a small bot or a test uses the function. · The mode given to the builder holds for every leaf that states none, so every leaf of a tree has a definite one. · The parameter and the property are `plugin`, core's word for a `PluginId` (`KvKey.plugin`): an `owner` is a `KvOwner` there. The phase design writes `contribute(owner)`; its names are …",
              "hash": "f19c8df4c82c"
            }
          }
        ],
        "defense": "The plugin is named once, at the contribution, and every node takes it from there. The bot runtime contributes for one plugin after another, so it needs the class; a small bot and a test need only the function. A declaration is recorded once its block has returned, so no part of a failed block reaches the tree.",
        "steps": [
          {
            "id": "s3.builder",
            "what": "Add `CommandTreeBuilder`, with `contribute` and `build()`, and `commandTree`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTreeBuilder.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#615-commanddefinitioncommandtreebuilderkt"
          },
          {
            "id": "s3.tests",
            "what": "Test the contributions of several plugins, and what a built definition refuses.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeBuilderTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#commandtreebuildertest-8-cases-s3"
          }
        ],
        "tests": [
          "component — `CommandTreeBuilderTest` (new, 8 cases): the function and the class give one tree, the order of the contributions, a block that throws, and a definition built from inside a block"
        ],
        "risks": [
          "A definition is written by one thread at a time: a builder shared between threads is not protected, except that a write after the freeze is refused from any thread",
          "A deadline out of bounds given to the builder is reported only where a leaf takes it",
          "The JVM class `CommandTreeBuilderKt` is part of the binary surface, so its file is never renamed"
        ],
        "source": "plan.md §3, §5.7, §5.13, §6.15, §8.3, §9",
        "link": "plan.md#57-contributions-and-the-builder"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`contribute` was built as the builder's one way to take commands, and it names the plugin they belong to.",
            "state": "as-planned"
          },
          {
            "text": "A plugin can contribute again, and the commands stand in the order they were contributed in.",
            "state": "as-planned"
          },
          {
            "text": "`commandTree` was built to open a `CommandTreeBuilder`, run its block on it and return what `build()` gives.",
            "state": "as-planned"
          },
          {
            "text": "`CommandTreeBuilder` was built as a public class with `contribute` and `build()`. A test shows that both ways give the same commands.",
            "state": "as-planned"
          },
          {
            "text": "The builder takes the acknowledgement, `Automatic()` where none is given, and a leaf that states none gets it.",
            "state": "as-planned"
          },
          {
            "text": "A contribution, a group or a leaf is recorded only once its block has returned. What a block throws passes through.",
            "state": "as-planned"
          },
          {
            "text": "The call that took such a block throws `IllegalStateException` once the block returns. The same holds for the block of a group or a leaf.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "the-freeze",
      "group": "Code",
      "name": "The freeze and `CommandDefinitionFailure`",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing checks a definition. In the old library a second command or subcommand of one name silently replaces the first, and a third level of subcommands throws while it is constructed. Core reports every problem of a configuration at once, and has no such report for a command.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:187` — a command registered under a name already taken replaces the other",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:212` — a subcommand does the same within its parent",
          "`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:49` — the third level writes to data that was never set",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigFailure.kt:29` — the shape at hand: one failure that lists every problem"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.2",
        "link": "../research/old-archetypes-and-blast-radius.md#subcommand-csubcommandkt9"
      },
      "options": [
        {
          "id": "one-pass-at-build",
          "name": "One pass when `build()` runs, after every contribution: it expands the parts, checks the whole description, and returns the tree or a `CommandDefinitionFailure` with every violation",
          "verdict": "accepted",
          "why": "A declaration only records and throws for no fault of the definition. Children are grouped by name before any table is made, and depth is checked while parts are expanded, so a part that includes itself stops at the limit. A later write to the description throws.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-definitions"
        },
        {
          "id": "check-at-construction",
          "name": "A check when a command object is constructed, or when it is added",
          "verdict": "declined",
          "why": "The subclass is not finished at the first, and a duplicate that another plugin adds later is invisible at the second.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "merge-or-last-wins",
          "name": "A merge, or the last one winning, for a name declared twice",
          "verdict": "declined",
          "why": "Both are silent, and both are faults on record in the projects that do them.",
          "wins": "a form that extends a command declared elsewhere, which this design does not have",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "path-on-every-violation",
          "name": "A command path on every violation",
          "verdict": "declined",
          "why": "Some faults belong to no command, such as parts nested too deep at the top of a contribution.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-the-freeze-and-its-rules"
        },
        {
          "id": "kind-on-a-violation",
          "name": "A kind on a violation",
          "verdict": "declined",
          "why": "Nothing branches on one.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-the-freeze-and-its-rules"
        },
        {
          "id": "rule-beside-its-subject",
          "name": "A later rule kept in the package it is about, such as `command.registration`",
          "verdict": "declined",
          "why": "That package uses `command.definition` already, so the two would use each other.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-the-freeze-and-its-rules"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build()` returns the tree, or one `CommandDefinitionFailure` that lists every violation at once.",
            "ref": "plan.md#58-the-freeze-and-its-rules",
            "excerpt": {
              "ref": "plan.md#58-the-freeze-and-its-rules",
              "heading": "5.8 The freeze and its rules",
              "paragraph": "`build()` first closes the seal, then expands, then checks. After it, whatever the outcome, every write and a second `build()` throw `IllegalStateException` with `The command definition is frozen: it takes nothing more`. The seal is an atomic flag, since a late write can come from a handler on another thread.",
              "hash": "f4564e7467c5"
            }
          },
          {
            "text": "A name declared twice under one parent is a violation, across plugins too.",
            "ref": "plan.md#58-the-freeze-and-its-rules",
            "excerpt": {
              "ref": "plan.md#58-the-freeze-and-its-rules",
              "heading": "5.8 The freeze and its rules",
              "paragraph": "`build()` first closes the seal, then expands, then checks. After it, whatever the outcome, every write and a second `build()` throw `IllegalStateException` with `The command definition is frozen: it takes nothing more`. The seal is an atomic flag, since a late write can come from a handler on another thread.",
              "hash": "f4564e7467c5"
            }
          },
          {
            "text": "Each rule is a pure function over the expanded definition, in one list that later rules join.",
            "ref": "plan.md#58-the-freeze-and-its-rules",
            "excerpt": {
              "ref": "plan.md#58-the-freeze-and-its-rules",
              "heading": "5.8 The freeze and its rules",
              "paragraph": "`build()` first closes the seal, then expands, then checks. After it, whatever the outcome, every write and a second `build()` throw `IllegalStateException` with `The command definition is frozen: it takes nothing more`. The seal is an atomic flag, since a late write can come from a handler on another thread.",
              "hash": "f4564e7467c5"
            }
          },
          {
            "text": "A rule of a later change stands in `command.definition`, in a file named after its subject.",
            "ref": "plan.md#58-the-freeze-and-its-rules",
            "excerpt": {
              "ref": "plan.md#58-the-freeze-and-its-rules",
              "heading": "5.8 The freeze and its rules",
              "paragraph": "`build()` first closes the seal, then expands, then checks. After it, whatever the outcome, every write and a second `build()` throw `IllegalStateException` with `The command definition is frozen: it takes nothing more`. The seal is an atomic flag, since a late write can come from a handler on another thread.",
              "hash": "f4564e7467c5"
            }
          },
          {
            "text": "A violation names its command and its plugin, and has no path where the fault belongs to no command.",
            "ref": "plan.md#58-the-freeze-and-its-rules",
            "excerpt": {
              "ref": "plan.md#58-the-freeze-and-its-rules",
              "heading": "5.8 The freeze and its rules",
              "paragraph": "`build()` first closes the seal, then expands, then checks. After it, whatever the outcome, every write and a second `build()` throw `IllegalStateException` with `The command definition is frozen: it takes nothing more`. The seal is an atomic flag, since a late write can come from a handler on another thread.",
              "hash": "f4564e7467c5"
            }
          },
          {
            "text": "After `build()`, every write and a second `build()` throw `IllegalStateException`.",
            "ref": "plan.md#58-the-freeze-and-its-rules",
            "excerpt": {
              "ref": "plan.md#58-the-freeze-and-its-rules",
              "heading": "5.8 The freeze and its rules",
              "paragraph": "`build()` first closes the seal, then expands, then checks. After it, whatever the outcome, every write and a second `build()` throw `IllegalStateException` with `The command definition is frozen: it takes nothing more`. The seal is an atomic flag, since a late write can come from a handler on another thread.",
              "hash": "f4564e7467c5"
            }
          }
        ],
        "defense": "A fault is reported where the whole definition is known, so a clash between two plugins is seen as surely as one within a group. Each rule takes the expanded definition and gives its faults, and a later change adds a rule to the list. Closing the definition before the check means that nothing reaches a tree unchecked.",
        "steps": [
          {
            "id": "s3.seal",
            "what": "Add the seal that refuses a write once the definition is built.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Seal.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#620-commanddefinitionsealkt"
          },
          {
            "id": "s3.freeze",
            "what": "Add the expanded definition, the expansion and the freeze that makes the tree.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/ExpandedDefinition.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Expansion.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#627-commanddefinitionfreezekt"
          },
          {
            "id": "s4.failure",
            "what": "Add `CommandViolation` and `CommandDefinitionFailure`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandViolation.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandDefinitionFailure.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#619-commanddefinitioncommanddefinitionfailurekt"
          },
          {
            "id": "s4.rules",
            "what": "Add the model's rules and the pass over them, and apply them before a tree is made.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DefinitionRules.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#626-commanddefinitiondefinitionruleskt"
          },
          {
            "id": "s4.tests",
            "what": "Test what each rule refuses and takes, that every fault is reported at once, and the failure.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandDefinitionFailureTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#definitionrulestest-13-cases-s4"
          },
          {
            "id": "s6.texts",
            "what": "Test the exact message of every problem and of the failure.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DefinitionTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#definitiontextsdeterministictest-14-cases-s6"
          }
        ],
        "tests": [
          "component — `DefinitionRulesTest` (new, 13 cases): each rule, every fault at once in the order of the definition, and a rule added to the list",
          "component — `CommandDefinitionFailureTest` (new, 5 cases): equality, a list that cannot be changed, no stack and no cause, and a refused definition that stays frozen",
          "deterministic — `DefinitionTextsDeterministicTest` (new, 14 cases): every message, word for word"
        ],
        "risks": [
          "Until its fourth stage lands nothing is refused: a definition that breaks a rule gives a wrong tree, or an exception",
          "The default of a `textOption` cannot be tested, so nothing reports a faulty one",
          "Names that differ in case alone are two names here",
          "That 2.5 seconds leave Discord's 3 seconds enough room is an assumption until a running bot measures it"
        ],
        "source": "plan.md §3, §5.8, §5.11, §6.18 to §6.20, §6.24 to §6.27, §8.3, §8.4, §9",
        "link": "plan.md#58-the-freeze-and-its-rules"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`build()` was built to lay the definition out, apply the rules, and give the tree or one `CommandDefinitionFailure` with every problem found.",
            "state": "as-planned"
          },
          {
            "text": "The later of two equal names is reported, with the plugin that declared the first. At the top this holds across the contributions.",
            "state": "as-planned"
          },
          {
            "text": "The eight rules were built as functions in the one list `MODEL_RULES`. A test adds a rule to the list and sees it applied.",
            "state": "as-planned"
          },
          {
            "text": "The list and its rules stand in `DefinitionRules.kt` of `command.definition`. No later change has added a rule yet.",
            "state": "as-planned"
          },
          {
            "text": "`CommandViolation` was built with `path`, `plugin` and `message`. Its path is `null` for parts nested too deep at the top of a contribution.",
            "state": "as-planned"
          },
          {
            "text": "The definition closes before anything is checked, so a refused one stays closed too. A later write and a second `build()` throw `IllegalStateException`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`Expansion.kt` and `DefinitionRules.kt` hold three line comments each beyond the plan's listings. Their code is the plan's.",
            "why": "Each further comment gives a reason or a fact that its line does not show, such as why the scope of a part closes even when `declare` throws.",
            "when": "Document, reconciling the documentation",
            "ref": "1e2177d",
            "link": "final-implementation.md#more-comments-than-the-listings"
          }
        ]
      }
    },
    {
      "id": "command-tree",
      "group": "Code",
      "name": "The immutable `CommandTree`",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.definition`",
      "gap": {
        "kind": "missing",
        "summary": "No finished form of the commands exists to read. The old objects stay open to change while the bot runs, and each carries its own Discord data beside its children, its texts and its running call.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:211` — a subcommand can be added at any time, and the help text is written again",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:274` — each command holds its own registration data, open to override",
          "`../architecture.md:1931` — registration, access, the typed paths, the dispatcher and help all rely on the tree"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#definition-and-tree"
      },
      "options": [
        {
          "id": "immutable-copy",
          "name": "An immutable copy: sealed `CommandNode` kinds, here `Group` and `Leaf`, each with its path, its owner and its settings as they hold there, and a path table",
          "verdict": "accepted",
          "why": "It is data, and a `suspend` function for each leaf, which is not a public member. No field and no type says which style wrote a node.",
          "source": "../architecture.md §7.2",
          "link": "../architecture.md#72-definitions"
        },
        {
          "id": "tree-of-instances",
          "name": "A tree that keeps the object a command was written as",
          "verdict": "declined",
          "why": "Code after the freeze could then depend on which style made a command, as it can in picocli, whose finished model holds the instance.",
          "source": "../research/two-definition-styles.md F3",
          "link": "../research/two-definition-styles.md#f3-what-the-finished-model-keeps-of-a-class-practice-the-projects-divide"
        },
        {
          "id": "public-lookup-by-path",
          "name": "A public lookup of a command by its path",
          "verdict": "declined",
          "why": "No unit needs one yet, and it can join the tree when one does.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The tree cannot change: every list it gives is a copy that takes no write.",
            "ref": "plan.md#59-the-tree",
            "excerpt": {
              "ref": "plan.md#59-the-tree",
              "heading": "5.9 The tree",
              "paragraph": "Every public list is a copy that cannot be changed. · Internal: `CommandTree.nodes`, the path table, a parent before its children; `Leaf.function`, a `suspend` function for any place or for a server alone; `Leaf.isServerOnly`; `CommandNode.facts`. · The tree is shared freely between threads. Equality of a tree and of a node is identity. · `CommandNode` is a sealed class with an internal abstract `facts`, as `OptionKey` is with `spec`. · The texts are `CommandTree(commands=2)`, `Group(movie)` and `Leaf(movie search)`.",
              "hash": "a9de4ca45e83"
            }
          },
          {
            "text": "Its nodes are `Group` and `Leaf`.",
            "ref": "plan.md#59-the-tree",
            "excerpt": {
              "ref": "plan.md#59-the-tree",
              "heading": "5.9 The tree",
              "paragraph": "Every public list is a copy that cannot be changed. · Internal: `CommandTree.nodes`, the path table, a parent before its children; `Leaf.function`, a `suspend` function for any place or for a server alone; `Leaf.isServerOnly`; `CommandNode.facts`. · The tree is shared freely between threads. Equality of a tree and of a node is identity. · `CommandNode` is a sealed class with an internal abstract `facts`, as `OptionKey` is with `spec`. · The texts are `CommandTree(commands=2)`, `Group(movie)` and `Leaf(movie search)`.",
              "hash": "a9de4ca45e83"
            }
          },
          {
            "text": "A node holds its settings as they hold there, those from above included.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "c8163471f6c3"
            }
          },
          {
            "text": "The path table and a leaf's handler are internal.",
            "ref": "plan.md#59-the-tree",
            "excerpt": {
              "ref": "plan.md#59-the-tree",
              "heading": "5.9 The tree",
              "paragraph": "Every public list is a copy that cannot be changed. · Internal: `CommandTree.nodes`, the path table, a parent before its children; `Leaf.function`, a `suspend` function for any place or for a server alone; `Leaf.isServerOnly`; `CommandNode.facts`. · The tree is shared freely between threads. Equality of a tree and of a node is identity. · `CommandNode` is a sealed class with an internal abstract `facts`, as `OptionKey` is with `spec`. · The texts are `CommandTree(commands=2)`, `Group(movie)` and `Leaf(movie search)`.",
              "hash": "a9de4ca45e83"
            }
          },
          {
            "text": "Nothing in the tree says how a node was written.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "c8163471f6c3"
            }
          }
        ],
        "defense": "Registration, access, the typed paths, the dispatcher and help all read this one value, so none of them can see a definition that is still being written. A node's settings are resolved once, when the tree is made, and no reader works out again what a group above it states.",
        "steps": [
          {
            "id": "s3.tree",
            "what": "Add `CommandTree` with its path table, and `CommandNode` with its two kinds.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTree.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#616-commanddefinitioncommandtreekt"
          },
          {
            "id": "s3.tests",
            "what": "Test the lists, the path table, the identity and the texts of a tree and its nodes.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#commandtreetest-4-cases-s3"
          }
        ],
        "tests": [
          "component — `CommandTreeTest` (new, 4 cases): lists that cannot be changed, a parent before its children in the path table, identity and the texts",
          "gating — `CommandDefinitionGatingTest` (new, shared): a handler taken from the tree reads its option and its path"
        ],
        "risks": [
          "The two menus of #127 add kinds of node, which breaks a `when` that lists them all; they come before any release",
          "An object that a handler's closure holds and that can change is shared by every invocation"
        ],
        "source": "plan.md §4, §5.9, §6.16, §6.17, §8.3, §9",
        "link": "plan.md#59-the-tree"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`commands`, `children` and `options` were built as copies that refuse every write.",
            "state": "as-planned"
          },
          {
            "text": "`CommandNode` was built as a sealed class with `Group` and `Leaf`, and with no other kind.",
            "state": "as-planned"
          },
          {
            "text": "Each node holds its visibility and its access with those above it counted in, and a leaf always has an acknowledgement. Help stays with its own node.",
            "state": "as-planned"
          },
          {
            "text": "The path table `nodes` and a leaf's `function` were built as internal members. The smoke run calls a handler from the tree, and it reads its option and its path.",
            "state": "as-planned"
          },
          {
            "text": "A command from a part stands in the tree as any other does, and no member of a node tells which way it was written.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "definition-tests",
      "group": "Tests",
      "name": "The tests of the definitions",
      "system": "command-model",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "No test covers a definition, since none exists. An old command cannot even be constructed in a test, because it needs a bot that is logged in.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:80` — every command reads the running bot's connection when it is constructed",
          "`../architecture.md:1893` — the tests that belong to this unit",
          "`../research/testing-without-discord.md:182` — the validator needs no test double"
        ],
        "source": "../research/README.md, Testing without Discord",
        "link": "../research/README.md#testing-without-discord"
      },
      "options": [
        {
          "id": "rules-as-a-pure-function",
          "name": "The model's rules tested as a pure function in the component set, with every violation returned at once; a part under two parents; a part that includes itself; a write after the freeze",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "dependent-suites",
          "name": "The suites of the modules that depend on `bottools-core`, run as well",
          "verdict": "declined",
          "why": "The code is new declarations alone, which no other module names, so no suite outside the module exercises it.",
          "source": "plan.md §8.6",
          "link": "plan.md#86-what-to-run-r-1025"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The change adds 100 cases in 17 classes across three sets: gating, component and deterministic.",
            "ref": "plan.md#85-sets-this-change-does-not-use-and-the-count",
            "excerpt": {
              "ref": "plan.md#85-sets-this-change-does-not-use-and-the-count",
              "heading": "8.5 Sets this change does not use, and the count",
              "paragraph": "Integration: nothing outside the module's own code is met. · End-to-end: no application journey exists or changes; nothing runs a tree. · User acceptance: nothing here is seen by a person until a command runs. · Nonfunctional: nothing here runs invocations side by side.",
              "hash": "181ad47e5b34"
            }
          },
          {
            "text": "Each rule is tested as a pure function, in the component set.",
            "ref": "plan.md#83-component-set",
            "excerpt": {
              "ref": "plan.md#83-component-set",
              "heading": "8.3 Component set",
              "paragraph": "Fourteen classes in `component/bottools/command/`, 81 cases.",
              "hash": "99a2fd0c500f"
            }
          },
          {
            "text": "Every message is fixed word for word in the deterministic set.",
            "ref": "plan.md#84-deterministic-set",
            "excerpt": {
              "ref": "plan.md#84-deterministic-set",
              "heading": "8.4 Deterministic set",
              "paragraph": "Two classes in `deterministic/bottools/command/`, 16 cases.",
              "hash": "776825508e22"
            }
          },
          {
            "text": "No test uses a mock.",
            "ref": "plan.md#8-the-tests",
            "excerpt": {
              "ref": "plan.md#8-the-tests",
              "heading": "8. The tests",
              "paragraph": "Tests are under `com.spartanlabs.testing.<set>.bottools.command`, with `.access`, `.context` and `.definition` as the class under test is. · Shared support is under `com.spartanlabs.testing.support.bottools.command`. · JUnit 5 through `kotlin.test`. No test uses a mock: everything here is pure or records into memory. · Each class has a KDoc of the repository's form, \"Component tests - …\"; inside it, line comments only. · Imports follow the repository's region layout. · The `test` compilation sees the `internal` declarations of `main`. · A case that runs a handler uses `runTest`. · A class …",
              "hash": "afe5cc718477"
            }
          },
          {
            "text": "Only the suites of `bottools-core` run, because no other module names the new code.",
            "ref": "plan.md#86-what-to-run-r-1025",
            "excerpt": {
              "ref": "plan.md#86-what-to-run-r-1025",
              "heading": "8.6 What to run (R-1025)",
              "paragraph": "Only what exercises the change.",
              "hash": "ed39a3f75aa9"
            }
          }
        ],
        "defense": "Everything here is pure or records into memory, so a case builds a definition and reads what comes out. A test context stands in for Discord where a handler runs. The opt-ins are read from the class files, because neither the compiler nor the ABI dump notices when one goes.",
        "steps": [
          {
            "id": "s3-s4.support",
            "what": "Add the shared support: small definitions with their trees and faults, and a context for a handler.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/definition/Definitions.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/context/TypedInvocation.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-shared-support"
          },
          {
            "id": "s1-s6.tests",
            "what": "Add the 17 classes, each in the stage that adds what it tests.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#8-the-tests"
          },
          {
            "id": "s6.smoke",
            "what": "Add the smoke cases of a whole definition.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#82-gating-set"
          },
          {
            "id": "s8.sets",
            "what": "Run each set's task, and see that each new class has a result under its own set.",
            "files": [],
            "check": "`./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest`",
            "link": "plan.md#86-what-to-run-r-1025"
          }
        ],
        "tests": [
          "gating — 3 cases in one class",
          "component — 81 cases in 14 classes",
          "deterministic — 16 cases in two classes"
        ],
        "risks": [
          "No test shows what the compiler refuses, such as a leaf inside a leaf: the types forbid each",
          "No test calls the builder from another module; none of its functions is `inline` or `suspend`",
          "How the API reference and the README read is not tested"
        ],
        "source": "plan.md §5.10, §5.11, §8",
        "link": "plan.md#8-the-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The case of `DefinitionRulesTest` on a deadline out of bounds writes \"two and a half seconds\" in its name, where the plan writes `2.5`.",
            "why": "The name of a method cannot hold a full stop on the JVM, so the plan's name does not compile. What the case does and asserts is the plan's.",
            "when": "Implementation, stage `s4`",
            "ref": "421c46b",
            "link": "final-implementation.md#one-case-of-the-rules-has-another-name"
          },
          {
            "what": "The change adds 117 cases in 19 classes, not 100 in 17. The 17 more are two in the gating class, one on the bound arguments, one on the settings, three on the rules, five on ready-made parts, and two new classes with five.",
            "why": "All but the two gating ones hold behaviour that the plan or a KDoc states and that no planned case shows: a part in a locked group, for one, could have stood open with every test passing. The two gating ones bring the two promises a mistake would cost most into that set: nothing opens a locked group, and a built definition takes nothing more.",
            "when": "Correction, answering Quality Review 1",
            "ref": "82f9cfd",
            "link": "final-implementation.md#the-tests-go-beyond-the-plans-list"
          },
          {
            "what": "`BotToolsDslTest` is a new component class with two cases: `BotToolsDsl` is a DSL marker, and it has binary retention.",
            "why": "Neither the compiler nor the ABI dump notices when `@DslMarker` goes, and the marker's two siblings in `annotation` each have a class of their own.",
            "when": "Correction, answering Quality Review 1",
            "ref": "82f9cfd",
            "link": "final-implementation.md#the-tests-go-beyond-the-plans-list"
          },
          {
            "what": "`CommandDefinitionNonFunctionalTest` brings the nonfunctional set in, which the plan leaves out. Its three cases have many threads read one tree, write after the build and close one seal.",
            "why": "Nothing runs commands side by side yet, but a tree is shared freely and a late write is refused from any thread. No case has several threads write one builder, which the plan does not support.",
            "when": "Correction, answering Quality Review 1",
            "ref": "82f9cfd",
            "link": "final-implementation.md#the-tests-go-beyond-the-plans-list"
          },
          {
            "what": "Twelve of the fourteen cases of `DefinitionTextsDeterministicTest` have names other than the plan's. What they do and assert is the plan's.",
            "why": "A name that states what the message does says what broke when the case fails.",
            "when": "Correction, answering Quality Review 1",
            "ref": "82f9cfd",
            "link": "final-implementation.md#the-cases-of-the-messages-have-other-names"
          },
          {
            "what": "The case of `CommandDefinitionNonFunctionalTest` in which many threads close one seal has them close the same 10,000 seals in order, 100 times over. Before, they closed a single seal in each of the 100 rounds.",
            "why": "A single close is over before the next thread has woken, so the case rarely noticed a seal that is not atomic. With this change such a seal was noticed in 20 of 20 runs, and the real one never failed.",
            "when": "Correction, answering Quality Review 2",
            "ref": "8060a65",
            "link": "final-implementation.md#the-tests-go-beyond-the-plans-list"
          },
          {
            "what": "The two support files, `Definitions.kt` and `TypedInvocation.kt`, have a fuller KDoc than the plan's: each parameter, receiver and result is named, and what makes a test fail.",
            "why": "Ten test classes use the support files, so their KDoc says what a caller has to know.",
            "when": "Document, reconciling the documentation",
            "ref": "1e2177d",
            "link": "final-implementation.md#more-comments-than-the-listings"
          }
        ],
        "statements": [
          {
            "text": "117 cases were added in 19 classes across four sets: 5 gating, 93 component, 16 deterministic and 3 nonfunctional. The 17 beyond the plan answer Quality Review 1.",
            "state": "amended",
            "ref": "final-implementation.md#the-tests-go-beyond-the-plans-list",
            "excerpt": {
              "ref": "final-implementation.md#the-tests-go-beyond-the-plans-list",
              "heading": "The tests go beyond the plan's list",
              "paragraph": "Departs from: · plan §8.2, with three gating cases and a KDoc for them; · plan §8.3, with fourteen component classes and 81 cases; · plan §8.5, by which the nonfunctional set is not used and the change adds 100 cases in 17 classes. · As built: 17 further cases, five of them in two further classes. §3 has the counts. · `CommandDefinitionGatingTest`, 5 where the plan has 3: · `a command cannot open the locked group it stands in`; · `a built definition refuses a further write`; · `BoundArgumentsTest`, 6 where the plan has 5: · `a required option whose binding failed throws the failure it holds`; …",
              "hash": "a67d1dec447a"
            }
          },
          {
            "text": "`DefinitionRulesTest` applies the model's rules as pure functions, with 16 cases in the component set.",
            "state": "as-planned"
          },
          {
            "text": "`DefinitionTextsDeterministicTest` fixes every message word for word, with 14 cases.",
            "state": "as-planned"
          },
          {
            "text": "No test uses a mock.",
            "state": "as-planned"
          },
          {
            "text": "The stages ran only the suites of `bottools-core`, and no code outside the module names the new packages. With the 17 further cases, the module's check passes with 984 tests in 140 classes. Quality Review 3 also ran the two modules that depend on it: 1024 tests in 143 classes, all passed.",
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
        "summary": "The README says that nothing takes an option yet, and names no way to define a command. The changelog has no entry for one either. Every unit updates both for what it adds.",
        "evidence": [
          "`README.md:32` — the first part of the command model, \"which nothing takes yet\"",
          "`CHANGELOG.md:9` — the unreleased changes",
          "`../architecture.md:1887` — every unit updates both files"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "readme-changelog-updated",
          "name": "`README.md` and `CHANGELOG.md` updated for the vocabulary, `Access`, the context's types, the builder, parts and the tree",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "logging-events-row",
          "name": "A row for the definitions in `docs/logging-events.md`",
          "verdict": "declined",
          "why": "Nothing here logs: a failure is a value handed to whoever starts the bot, who reports it.",
          "source": "plan.md §5.12",
          "link": "plan.md#512-logging"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`README.md` says that commands can be declared and checked, and that nothing runs them yet.",
            "ref": "plan.md#628-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#628-readme-changelog-and-contributing",
              "heading": "6.28 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows. `README.md:12`, the build files, `docs/logging-events.md`, `docs/dokka` and `website/` need no change.",
              "hash": "c51f80520995"
            }
          },
          {
            "text": "`CHANGELOG.md` gains one entry under Unreleased.",
            "ref": "plan.md#628-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#628-readme-changelog-and-contributing",
              "heading": "6.28 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows. `README.md:12`, the build files, `docs/logging-events.md`, `docs/dokka` and `website/` need no change.",
              "hash": "c51f80520995"
            }
          },
          {
            "text": "`CONTRIBUTING.md` names the definitions in the module's row.",
            "ref": "plan.md#628-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#628-readme-changelog-and-contributing",
              "heading": "6.28 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows. `README.md:12`, the build files, `docs/logging-events.md`, `docs/dokka` and `website/` need no change.",
              "hash": "c51f80520995"
            }
          },
          {
            "text": "The API reference gains the pages of the four packages and of the marker, with KDoc on every public declaration.",
            "ref": "plan.md#7-documentation-impact",
            "excerpt": {
              "ref": "plan.md#7-documentation-impact",
              "heading": "7. Documentation impact",
              "paragraph": "Level 1. KDoc on every public and internal top-level type, function and property; `//region` import groups; the line comments of the listings. KDoc says what a declaration guarantees in this release and never how, and it names no issue, no unit, no later part and nothing that does not exist. The private declarations need none. `reportUndocumented` fails the build on an undocumented public declaration, `equals`, `hashCode` and `toString` included. Every KDoc carries `@param` for each parameter, `@return` for each result and `@throws` for each exception a caller should handle.",
              "hash": "aac9b91019f1"
            }
          }
        ],
        "defense": "What `bottools-core` holds grows by four packages, and these three files say what it holds. The README no longer says that nothing takes an option, since a leaf does now, and it says that nothing runs a command yet.",
        "steps": [
          {
            "id": "s1-s5.kdoc",
            "what": "Write the KDoc of every declaration in the stage that adds it, from which the API reference gains its pages.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/BotToolsDsl.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "id": "s7.documents",
            "what": "Bring the three documents to the text the plan gives.",
            "files": [
              "README.md",
              "CHANGELOG.md",
              "CONTRIBUTING.md"
            ],
            "check": "read against the plan's text",
            "link": "plan.md#628-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [
          "The later units change the same three files, so each lands on top of the one before it",
          "A KDoc link to a declaration of a later stage fails Dokka, so it stays in backticks until that stage"
        ],
        "source": "plan.md §5.11, §5.12, §6.28, §7",
        "link": "plan.md#628-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`README.md` says that commands can be declared and checked, and that nothing runs them yet. It describes their options and their definitions.",
            "state": "as-planned"
          },
          {
            "text": "`CHANGELOG.md` gained one entry under Unreleased, in Added. The entry on the options no longer says that nothing takes them.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md` names the definition of commands in the row of `bottools-core`: the scopes, the ready-made parts, the freeze and the tree.",
            "state": "as-planned"
          },
          {
            "text": "The aggregated API reference holds the new declarations, and every public one has its KDoc.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`README.md` says that a refused definition comes \"with every problem found\", where the plan first wrote \"with every problem of the definition\". The plan's text was corrected in the same commit, so the two agree.",
            "why": "What a fault of depth cuts off is checked only once that fault is gone, so one failure does not always list every problem.",
            "when": "Implementation, stage `s7`",
            "ref": "525603f",
            "link": "plan.md#628-readme-changelog-and-contributing"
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
        "summary": "Of the command model, the ABI dump names the package of the options alone, and every public declaration this unit adds must reach it. Units that touch the dump land one after the other, the later one renewing it.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:7` — the first of the options' declarations, the only ones of the command model",
          "`../architecture.md:1917` — two units that touch the dump land one after the other",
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
            "text": "The ABI dump of `bottools-core` grows from 886 to 1099 lines, and no line changes.",
            "ref": "plan.md#629-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#629-the-abi-dump-and-the-version",
              "heading": "6.29 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 886 to 1099 lines, 213 more, and no line changes. `BotToolsDsl` becomes lines 1 to 3, and the command blocks become lines 10 to 219, before `command/option/ArgumentError`. It has 998 lines after s1 (112 more), 1014 after s2 (16), 1079 after s3 (65, `CommandScope` without its `add`), 1094 after s4 (15: the failure 6, the violation 9) and 1099 after s5 (5: `CommandPart` 4, `add` 1).",
              "hash": "4c61139d8f99"
            }
          },
          {
            "text": "Everything public here is Stable Core.",
            "ref": "plan.md#510-tiers-and-linkage",
            "excerpt": {
              "ref": "plan.md#510-tiers-and-linkage",
              "heading": "5.10 Tiers and linkage",
              "paragraph": "Everything public is Stable Core and carries no marker of a tier. · Gated, so stable to call and Experimental to implement: `CommandContext`, `GuildCommandContext`, `CommandScope`, `GroupScope`, `ContributionScope`, `LeafScope`, `NodeSettings`, `LeafSettings`. · `CommandPart` is open and keeps its one function. Everything else is sealed, final or an enum. · Neither the compiler nor the dump notices when a gate goes, so tests read it from the class files. · No public function is `inline`, `reified` or itself `suspend`, so no test from another module is needed. · `internal` constructors are not …",
              "hash": "81a51a79d40c"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#629-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#629-the-abi-dump-and-the-version",
              "heading": "6.29 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 886 to 1099 lines, 213 more, and no line changes. `BotToolsDsl` becomes lines 1 to 3, and the command blocks become lines 10 to 219, before `command/option/ArgumentError`. It has 998 lines after s1 (112 more), 1014 after s2 (16), 1079 after s3 (65, `CommandScope` without its `add`), 1094 after s4 (15: the failure 6, the violation 9) and 1099 after s5 (5: `CommandPart` 4, `add` 1).",
              "hash": "4c61139d8f99"
            }
          }
        ],
        "defense": "A dump that only gains lines shows that no caller of `bottools-core` is affected. Nothing is published, so the version has no reason to move. The interfaces that will gain members need an opt-in to implement, so growing them later breaks no one who only uses them.",
        "steps": [
          {
            "id": "s1-s5.dump",
            "what": "Regenerate and review the dump at the end of each stage that adds a public declaration: 998 lines, then 1014, 1079, 1094 and 1099.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `./gradlew :bottools-core:check`",
            "link": "plan.md#629-the-abi-dump-and-the-version"
          },
          {
            "id": "s8.reference",
            "what": "Check that the umbrella's jars and the aggregated API reference take in the new packages.",
            "files": [],
            "check": "`./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate`",
            "link": "plan.md#86-what-to-run-r-1025"
          }
        ],
        "tests": [
          "component — `DefinitionSurfaceTest` (new, shared) and `CommandContextGateTest` (new, shared): the opt-ins, which the dump does not record"
        ],
        "risks": [
          "The names, the four packages and the class `CommandTreeBuilderKt` are fixed for good at the first release",
          "`CommandPart` keeps its one function for good, since an application implements it without an opt-in"
        ],
        "source": "plan.md §5.6, §5.10, §5.11, §6.29, §8.6, §9",
        "link": "plan.md#629-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The ABI dump of `bottools-core` grew from 886 to 1099 lines: 213 added, and none changed or removed. The umbrella's sources jar holds the new declarations, and the check of its javadoc jar passes.",
            "state": "as-planned"
          },
          {
            "text": "Everything public in the four packages is Stable Core, and so is `BotToolsDsl`: none of it carries an experimental marker. Eight interfaces need the opt-in to be implemented.",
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
      "id": "what-builds-on-the-tree",
      "group": "Left for later",
      "name": "What writes to the description and reads the tree",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command`",
      "gap": {
        "kind": "missing",
        "summary": "A tree alone runs nothing. No class can be written as a command, no pass holds a tree to Discord's own rules, nothing decides who may run a command, and a context cannot reply.",
        "evidence": [
          "`../architecture.md:607` — what the definitions must not own",
          "`../architecture.md:1929` — the units that add to the scopes and to a node's settings",
          "`../architecture.md:1932` — what this unit gives the context, and what a later one adds"
        ],
        "source": "../architecture.md §13.2",
        "link": "../architecture.md#132-the-contracts-between-the-units"
      },
      "options": [
        {
          "id": "with-later-units",
          "name": "Left to the units that build on this one: the command classes (#112), Discord's rules and the registration (#113), the decision on access (#114), the checks (#115), aliases and typed paths (#116), the context's replies (#119), the dispatcher (#120), help (#123), menu entries (#127) and component routes (#128)",
          "verdict": "accepted",
          "why": "Each adds members to the scopes and rules to the same pass, never a second way to write. Nothing is released, so each addition breaks no consumer.",
          "source": "../architecture.md §13.2",
          "link": "../architecture.md#132-the-contracts-between-the-units"
        },
        {
          "id": "locale-and-event-now",
          "name": "The locale and JDA's event on the context in this change",
          "verdict": "declined",
          "why": "They come with what fills them: the locale with the replies (#119), and the event with the dispatcher and the JDA adapters (#120, #121).",
          "source": "plan.md §4, §12",
          "link": "plan.md#12-sequencing-and-follow-ups"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Nothing reads or runs a tree in this change, because each part that builds on a definition is a change of its own: the command classes (#112), registration (#113), the access decision (#114), checks (#115), aliases (#116), replies (#119), dispatch (#120), menus (#127) and component routes (#128).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "b1559e6a5460"
            }
          }
        ],
        "defense": "Each of these parts has rules and tests of its own, and none is needed to write a definition or to read a tree. What this change fixes for them is one way to write a command, one list of rules and one tree to read.",
        "steps": [],
        "tests": [],
        "risks": [
          "Nothing calls a handler outside the tests until #120",
          "A name, a text or a count that Discord refuses gives a tree until #113 reports it, and so does an option with an empty range or with two choices of one name"
        ],
        "source": "plan.md §4, §11, §12",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Nothing that reads or runs a tree was added: no code outside `com.spartanlabs.bottools.command` uses the new packages. The command classes stay with #112, registration with #113, the access decision with #114, the replies with #119 and dispatch with #120.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "cdc560245fea"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains four packages at Stable Core, `com.spartanlabs.bottools.command` with its `access`, `context` and `definition`, and the marker `BotToolsDsl`. Its ABI dump grows from 886 to 1099 lines and no line changes. Commands can be declared and checked, and nothing runs them until the later units of the command model land. No other module, build file or dependency changes, nothing is published and the version stays `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the definitions reach consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "Its public API gains four packages and the marker, and its ABI dump grows from 886 to 1099 lines with no line changed. No type of JDA joins the surface, and no dependency is added.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "The umbrella's sources and javadoc jars gain the new files and declarations, and the aggregated API reference gains the pages of the four packages and of the marker with the site's next deployment.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The CI workflows",
        "kind": "system",
        "effect": "additive",
        "system": null,
        "summary": "The jobs are the same. The build job runs the 117 new cases, none of them heavy, and the dump check; the Dokka job renders the pages of the new packages.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The later units of the command model (#112 to #130)",
        "kind": "system",
        "effect": "additive",
        "system": "command-model",
        "summary": "`command-classes` (#112) and `command-access` (#114), which this unit alone blocks, stop waiting; `command-context` (#119) then waits for #114 alone. The others add rules, members or parts to the definitions, or read the tree. #118 and #129 take nothing from it.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7), the stats framework (#10), the plugins (#11 to #15) and MagicBot",
        "kind": "consumer",
        "effect": "additive",
        "system": null,
        "summary": "The runtime contributes for each plugin and for the application, starts with the tree and reports a `CommandDefinitionFailure`. The plugins and the stats framework declare their commands in a contribution, and MagicBot names itself with a `PluginId` for its own.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The phase design, the parent design and #110's consequences",
        "kind": "repository",
        "effect": "additive",
        "system": "command-model",
        "summary": "They carry five dated notes of 2026-12-29: three on the phase design (the two settings types, a violation of no command, what `settings` is in a class), one on the parent design (the default visibility) and one on #110's consequences (the faults of an option reported now).",
        "link": "consequences.md#23-documents-and-boards"
      },
      {
        "who": "Per-server command permissions (#131)",
        "kind": "system",
        "effect": "additive",
        "system": "command-model",
        "summary": "It takes the `CommandPath` that names a command or a group in a server's map, the `Access` that holds there, and `Access.Administrator.locked()` for its own commands. It still waits for #114 and #120, and whether a definition can ask for another Discord permission is its own to settle.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "The command classes (#112)",
        "need": "required",
        "system": "command-model",
        "summary": "Write the same description over this unit's records, with a seal of their own. `settings` is a `NodeSettings` in a group class and a `LeafSettings` in a leaf class.",
        "link": "plan.md#55-the-scopes-and-a-nodes-settings"
      },
      {
        "who": "The units that add a rule (#113, #115, #116, #124, #126, #127, #128, #130)",
        "need": "required",
        "system": "command-model",
        "summary": "Add it to the one list the freeze applies, in a file of `command.definition` named after its subject. #113 settles the place of Discord's rules.",
        "link": "plan.md#58-the-freeze-and-its-rules"
      },
      {
        "who": "The replies, the dispatcher and the JDA adapters (#119, #120, #121)",
        "need": "required",
        "system": "command-model",
        "summary": "Bring what the phase design puts on the context and the scope of no unit names: the locale with #119, and JDA's event with #120 and #121.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The online command (#8)",
        "need": "required",
        "system": "command-model",
        "summary": "Make its function of two steps generic in the handler's own context type. With steps on the plain `CommandContext`, a step in a server-only leaf cannot read the server.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The units that touch the ABI dump",
        "need": "required",
        "system": "command-model",
        "summary": "Land one after the other, each regenerating the dump on top of the last. This one follows #110, and the same order holds for the README, the changelog and the contributing guide.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "An application that tests its handlers",
        "need": "optional",
        "system": "command-model",
        "summary": "Write a context of its own, with the opt-in. It cannot make an `ArgumentError.Missing`, whose constructor is internal, until the test fixtures are published (#17).",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Consumers of `bottools-core`",
        "need": "none",
        "system": "command-model",
        "summary": "Nothing to change: the additions are new API, with no new dependency, and neither writing a definition nor reading a tree needs an opt-in.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`CommandPath`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The words that name a command, one or more, from the top down. It is equal by its words and checks no name.",
        "link": "plan.md#52-the-shared-vocabulary"
      },
      {
        "surface": "`Invocation`, `InvocationLocation`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "How a command was invoked, in four kinds that stay complete, and where: a server's channel or a direct message.",
        "link": "plan.md#52-the-shared-vocabulary"
      },
      {
        "surface": "`Visibility`, `Acknowledgement`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "Who sees a reply, and how a command answers Discord's deadline: automatically, by the handler alone, or at once.",
        "link": "plan.md#52-the-shared-vocabulary"
      },
      {
        "surface": "`Access`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "Who may run a command, as a definition declares it: `Everyone`, `Manager` or `Administrator`, and `locked()` for what a server cannot loosen. Its level and its lock cannot be read from outside.",
        "link": "plan.md#53-access-as-a-declared-value"
      },
      {
        "surface": "`CommandContext`, `GuildCommandContext`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "command-model",
        "summary": "What a handler receives: how, by whom and where the command was invoked, and the values of its options. In the second the server is always there. Implementing one needs the opt-in of `ExperimentalForInheritanceBotToolsApi`, because later units add members.",
        "link": "plan.md#54-what-a-handler-receives"
      },
      {
        "surface": "`CommandScope`, `GroupScope`, `ContributionScope`, `LeafScope`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "command-model",
        "summary": "The blocks a definition is written in: `leaf`, `guildLeaf`, `group` and `add`, and in a leaf its options and its handler. Implementing one needs the opt-in of `ExperimentalForInheritanceBotToolsApi`, because later units add members.",
        "link": "plan.md#55-the-scopes-and-a-nodes-settings"
      },
      {
        "surface": "`NodeSettings`, `LeafSettings`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "command-model",
        "summary": "What a node states: its long help, its visibility and its access, and on a leaf alone its acknowledgement. Implementing one needs the opt-in of `ExperimentalForInheritanceBotToolsApi`, because later units add members.",
        "link": "plan.md#55-the-scopes-and-a-nodes-settings"
      },
      {
        "surface": "`CommandPart`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "command-model",
        "summary": "A ready-made part of a definition, mounted anywhere commands are declared, any number of times. An application writes its own with no opt-in, and its one function stays its only one.",
        "link": "plan.md#56-a-ready-made-part"
      },
      {
        "surface": "`commandTree`, `CommandTreeBuilder`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "Open a definition, take the commands each plugin contributes, and build once: the tree, or one failure with every problem found.",
        "link": "plan.md#57-contributions-and-the-builder"
      },
      {
        "surface": "`CommandDefinitionFailure`, `CommandViolation`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "A definition that cannot be used, with every problem found, each with its plugin and, where it belongs to one, its command. What stands below a fault of depth is checked only once the depth is right.",
        "link": "plan.md#58-the-freeze-and-its-rules"
      },
      {
        "surface": "`CommandTree`, `CommandNode`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The commands as they were built, immutable: groups with their children, and leaves with their options and their acknowledgement. #127 adds kinds of node before any release.",
        "link": "plan.md#59-the-tree"
      },
      {
        "surface": "`BotToolsDsl`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The marker of the builder: inside a block, only the innermost one is reached without a label.",
        "link": "plan.md#510-tiers-and-linkage"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "downstream.2",
        "what": "The build job runs 117 new cases, not 100.",
        "why": "Seventeen cases were added to close the gaps that Quality Review 1 found in the tests.",
        "when": "Correction, answering Quality Review 1",
        "ref": "final-implementation.md#the-tests-go-beyond-the-plans-list"
      },
      {
        "what": "One failure does not always list everything that is wrong with a definition.",
        "why": "What stands in a group at the third level, or in a part that nests others too deep, is checked only once the depth is right.",
        "entry": "api.9",
        "when": "Document, reconciling the documentation",
        "ref": "consequences.md#5-known-gaps"
      },
      {
        "what": "The issue on per-server command permissions (#131) is among those that build on this change: it takes `CommandPath` and `Access`.",
        "why": "The planned consequences did not name it.",
        "entry": "downstream.6",
        "when": "Document, reconciling the documentation",
        "ref": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "dump": {
      "computed": {
        "base": "c354f1b",
        "merge": "30b90ac",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 886,
            "classes": 103,
            "members": 577
          },
          "after": {
            "lines": 1099,
            "classes": 137,
            "members": 688
          },
          "classes": {
            "added": [
              "BotToolsDsl",
              "Acknowledgement",
              "Acknowledgement$Automatic",
              "Acknowledgement$Immediate",
              "Acknowledgement$Manual",
              "CommandPath",
              "Invocation",
              "Invocation$MessageMenu",
              "Invocation$Slash",
              "Invocation$Typed",
              "Invocation$UserMenu",
              "InvocationLocation",
              "InvocationLocation$DirectMessage",
              "InvocationLocation$Guild",
              "Visibility",
              "Access",
              "Access$Companion",
              "CommandContext",
              "GuildCommandContext",
              "CommandDefinitionFailure",
              "CommandNode",
              "CommandNode$Group",
              "CommandNode$Leaf",
              "CommandPart",
              "CommandScope",
              "CommandTree",
              "CommandTreeBuilder",
              "CommandTreeBuilderKt",
              "CommandViolation",
              "ContributionScope",
              "GroupScope",
              "LeafScope",
              "LeafSettings",
              "NodeSettings"
            ],
            "removed": []
          },
          "members": {
            "added": 111,
            "removed": []
          },
          "addedKinds": {
            "annotation": 1,
            "interface": 12,
            "nested": 12,
            "final": 8,
            "abstract": 1
          },
          "seams": [
            {
              "name": "Acknowledgement",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "Acknowledgement.Automatic",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "Acknowledgement.Immediate",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "Acknowledgement.Manual",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [
                "CommandTreeBuilder(…)",
                "commandTree()",
                "LeafSettings.acknowledgement"
              ],
              "returnedBy": [
                "CommandNode.Leaf.getAcknowledgement"
              ]
            },
            {
              "name": "Invocation",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "Invocation.MessageMenu",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "Invocation.Slash",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "Invocation.Typed",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "Invocation.UserMenu",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": [
                "CommandContext.getInvocation"
              ]
            },
            {
              "name": "InvocationLocation",
              "kind": "interface",
              "members": 1,
              "implementations": [
                {
                  "name": "InvocationLocation.DirectMessage",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "InvocationLocation.Guild",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": [
                "CommandContext.getLocation",
                "GuildCommandContext.getLocation"
              ]
            },
            {
              "name": "CommandContext",
              "kind": "interface",
              "members": 8,
              "implementations": [
                {
                  "name": "GuildCommandContext",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "GuildCommandContext",
              "kind": "interface",
              "members": 2,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "CommandNode",
              "kind": "abstract",
              "members": 6,
              "implementations": [
                {
                  "name": "CommandNode.Group",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "CommandNode.Leaf",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "CommandPart",
              "kind": "interface",
              "members": 1,
              "implementations": [],
              "takenBy": [
                "CommandScope.add"
              ],
              "returnedBy": []
            },
            {
              "name": "CommandScope",
              "kind": "interface",
              "members": 4,
              "implementations": [
                {
                  "name": "ContributionScope",
                  "nested": false,
                  "isNew": true
                },
                {
                  "name": "GroupScope",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [
                "CommandPart.declare"
              ],
              "returnedBy": []
            },
            {
              "name": "ContributionScope",
              "kind": "interface",
              "members": 0,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "GroupScope",
              "kind": "interface",
              "members": 0,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "LeafScope",
              "kind": "interface",
              "members": 2,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "LeafSettings",
              "kind": "interface",
              "members": 1,
              "implementations": [
                {
                  "name": "LeafScope",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "NodeSettings",
              "kind": "interface",
              "members": 3,
              "implementations": [
                {
                  "name": "GroupScope",
                  "nested": false,
                  "isNew": true
                },
                {
                  "name": "LeafSettings",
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
    "updated": "2026-12-29T21:18:53Z",
    "added": [
      {
        "class": "CommandPathTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/CommandPathTest.kt",
        "tests": 5,
        "stage": "s1",
        "rows": [
          "shared-vocabulary",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "InvocationLocationTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/InvocationLocationTest.kt",
        "tests": 3,
        "stage": "s1",
        "rows": [
          "shared-vocabulary",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "AcknowledgementTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/AcknowledgementTest.kt",
        "tests": 3,
        "stage": "s1",
        "rows": [
          "shared-vocabulary",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "AccessTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessTest.kt",
        "tests": 3,
        "stage": "s1",
        "rows": [
          "access-value",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "AccessCombinationDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/access/AccessCombinationDeterministicTest.kt",
        "tests": 2,
        "stage": "s1",
        "rows": [
          "access-value",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "BoundArgumentsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/context/BoundArgumentsTest.kt",
        "tests": 6,
        "stage": "s2",
        "rows": [
          "command-context",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CommandContextGateTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/context/CommandContextGateTest.kt",
        "tests": 1,
        "stage": "s2",
        "rows": [
          "command-context",
          "abi-dump-and-version",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CommandScopeTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandScopeTest.kt",
        "tests": 6,
        "stage": "s3",
        "rows": [
          "builder-scopes",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NodeSettingsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/NodeSettingsTest.kt",
        "tests": 9,
        "stage": "s3",
        "rows": [
          "builder-scopes",
          "access-value",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CommandTreeBuilderTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeBuilderTest.kt",
        "tests": 8,
        "stage": "s3",
        "rows": [
          "contributions",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CommandTreeTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt",
        "tests": 4,
        "stage": "s3",
        "rows": [
          "command-tree",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "DefinitionRulesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt",
        "tests": 16,
        "stage": "s4",
        "rows": [
          "the-freeze",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CommandDefinitionFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandDefinitionFailureTest.kt",
        "tests": 5,
        "stage": "s4",
        "rows": [
          "the-freeze",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CommandPartTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandPartTest.kt",
        "tests": 19,
        "stage": "s5",
        "rows": [
          "access-value",
          "builder-scopes",
          "command-part",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CommandDefinitionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt",
        "tests": 5,
        "stage": "s6",
        "rows": [
          "access-value",
          "command-part",
          "the-freeze",
          "command-tree",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "DefinitionSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionSurfaceTest.kt",
        "tests": 3,
        "stage": "s6",
        "rows": [
          "builder-scopes",
          "abi-dump-and-version",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "DefinitionTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DefinitionTextsDeterministicTest.kt",
        "tests": 14,
        "stage": "s6",
        "rows": [
          "the-freeze",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "BotToolsDslTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/BotToolsDslTest.kt",
        "tests": 2,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "builder-scopes",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CommandDefinitionNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt",
        "tests": 3,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "the-freeze",
          "command-tree",
          "definition-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "ExperimentalForInheritanceBotToolsApiGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "BotToolsExceptionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ValueFormatExceptionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "IdsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NamesGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "EventLogGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "LoggingEventsTableGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ResultsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SettingGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "InMemoryStorageGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 36,
        "result": {
          "state": "passed",
          "passed": 36,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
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
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ExperimentalForInheritanceBotToolsApiTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ArgumentErrorTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ChoiceTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "MentionableIdTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionBindingTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionKeyTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionsSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "BotConfigLoadTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "BotConfigTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigEventsTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigPropertiesTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigReadTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigSchemaTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "PrivilegedIntentsTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SecretTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "BotToolsExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ValueFormatExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "IdsTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NameComparisonTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NameConstantTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NameConstructorTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NameParseTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "EventCatalogueTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "EventFieldsTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "EventLogTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "LoggingSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "FlatMapTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "FoldFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "RecoverFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SuspendCatchingTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SettingAccessTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SettingTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SettingTextAccessTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "DataSetNameTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ErasureReportTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "InMemoryAccountLinkStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "InMemoryGuildSettingStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "InMemoryJobStateStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 14,
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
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
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "InMemorySubscriptionStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 39,
        "result": {
          "state": "passed",
          "passed": 39,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "InMemoryUserDataEraserTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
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
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "StoragePagesTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "StoragePortsGateTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "StoredValuesTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SuspendingAccountLinkStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SuspendingGuildSettingStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SuspendingJobStateStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 14,
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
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
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SuspendingSubscriptionStoreTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 39,
        "result": {
          "state": "passed",
          "passed": 39,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SuspendingUserDataEraserTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsBooleanTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsDurationTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsEnumerationTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsIdsTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsListTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsRoundTripTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsTextTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsWholeNumberTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextParserTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigFilesIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "IdsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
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
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "EventLogOutputIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ResultHelpersLinkageTest",
        "module": "bottools-data-sqlite",
        "testSet": "integration",
        "tests": 29,
        "result": {
          "state": "passed",
          "passed": 29,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextParserLinkageTest",
        "module": "bottools-data-sqlite",
        "testSet": "integration",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SerializationLinkageTest",
        "module": "bottools-stats",
        "testSet": "integration",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ArgumentErrorTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionIdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionNumbersDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "BotConfigRulesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigNamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ValueFormatExceptionDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "IdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NameSyntaxDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "EventFieldKeysDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "LogTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ResultsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SettingTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ErasureReportDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "PageLimitDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "RecordedTimeDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "StorageNamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "StoredTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "CodecSupportDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsBooleanDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsDurationDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsEnumerationDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsIdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsListDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsPhrasesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsWholeNumberDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "OptionPrivacyNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "ConfigPrivacyNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "BotToolsExceptionNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "NamesNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "EventLogNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "SettingPrivacyNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "InMemoryStorageNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "StoredValuesNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      },
      {
        "class": "TextCodecsNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T21:18:53Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "build-logic": {
          "gating": 3,
          "component": 6,
          "integration": 7,
          "deterministic": 2,
          "e2e": 4,
          "nonfunctional": 3
        }
      }
    }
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
        "state": "OPEN"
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
      "issue": 112,
      "note": "commands written as classes, over the same description"
    },
    {
      "issue": 113,
      "note": "Discord's own rules, added to the freeze, and the registration; an option with an empty range or with two choices of one name"
    },
    {
      "issue": 114,
      "note": "the decision on who may run a command; public reading of an access's level and lock, if a consumer's grants need it"
    },
    {
      "issue": 115,
      "note": "the checks and the cooldown, and the rule on a plugin's id"
    },
    {
      "issue": 116,
      "note": "aliases and the resolution of a typed path"
    },
    {
      "issue": 119,
      "note": "replies, stores and messages on the context, and the locale"
    },
    {
      "issue": 120,
      "note": "running a tree; JDA's event on the context, with #121"
    },
    {
      "issue": 121,
      "note": "JDA's event on the context, with #120"
    },
    {
      "issue": 127,
      "note": "the two menus, and the settings and the description of a menu command"
    },
    {
      "issue": 128,
      "note": "component routes, declared in a contribution"
    },
    {
      "issue": 8,
      "note": "the function of the online command, generic in the handler's context type"
    },
    {
      "issue": 17,
      "note": "an `ArgumentError.Missing` that a consumer's test can make"
    },
    {
      "name": "A public lookup of a command by its path",
      "note": "the change that needs it; no issue holds it yet"
    },
    {
      "name": "A default visibility for a whole tree",
      "note": "the change that needs it; no issue holds it yet"
    },
    {
      "name": "A kind on a violation",
      "note": "the change that needs it; no issue holds it yet"
    },
    {
      "name": "Names and descriptions in several languages",
      "note": "the change that needs them; no issue holds it yet"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The resolved open point in the trail named `plan.md` as text, because the plan was not on this branch yet when the event arrived. It links the plan's section on contributions now.",
        "when": "2026-12-29"
      },
      {
        "what": "`CommandTreeTest` was recorded under s6, because the report of that stage named it again. It was added in s3, in commit c0a96f8, and has not changed since, so it stands under s3. It is counted once, with its 4 cases.",
        "when": "2026-12-29"
      },
      {
        "what": "The end of stage s7, and the start of s8 with it, were recorded at 20:49:08Z on 2026-12-29, when the report arrived, which put the start of s8 after its end at 20:47:45Z. They stand at 20:44:10Z now, the time the report itself gave. The three reports from s7 on were applied again to a copy of the record: as they arrived they gave the board as it stood, and at their own times only this time differed, on the two stages and in the saved copy of the step.",
        "when": "2026-12-29"
      },
      {
        "what": "A Quality Review was recorded at 2026-12-29 21:08:00 UTC: The time sent with the verdict of the second review was an estimate, ahead of the clock. This is the clock's reading right after it was sent. It is recorded at 21:06:08 UTC; the visits it bounds (remediation, qa), the review's time and the tests' results move with it.",
        "when": "2026-12-29",
        "retime": {
          "event": "qa-pass",
          "from": "2026-12-29T21:08:00Z",
          "to": "2026-12-29T21:06:08Z"
        }
      },
      {
        "what": "An implementation stage's report of 2026-12-29 20:47:45 UTC is reworded in the report that closed s8: the report left out a check that had passed. The passage now reads \"The check of the umbrella's javadoc jar passed. The new declarations are in the umbrella's sources jar\".",
        "when": "2026-12-29",
        "reword": {
          "event": "implementation-stage",
          "at": "2026-12-29T20:47:45Z",
          "from": "sha256:d523a2bec8e8",
          "to": "sha256:acc3bc5632b3"
        }
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "110": "../110-command-options/dashboard.html",
    "112": "../112-command-classes/dashboard.html"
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
