/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 110,
  "slug": "110-command-options",
  "folder": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options",
  "kind": "issue",
  "title": "Command options",
  "issueTitle": "Phase 3 · 1 — Command options: typed keys, their factories and the binding of one value",
  "function": "Nothing in `bottools-core` describes an argument of a command. The old `Option` took its type as a word, read any word it did not know as a text, and every slash option reached its handler as text. This run adds the `com.spartanlabs.bottools.command.option` package: typed option keys that say whether a value is always there; a named factory for each of Discord's option types, and `textOption` over a core `TextParser`, with their choices, ranges, lengths and defaults; ids as the values of a person, a role and a channel; one pure binding of a raw value to an option's type, for the slash form and for typed text; and `ArgumentError`, the sealed set of an argument's failures. Component tests cover the factories and deterministic tables the binding. Unit 1 of #5, the command model, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-28T23:24:28Z",
  "parent": {
    "issue": 5,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-110-command-options",
  "baseline": {
    "ref": "main",
    "sha": "f60d01d9ce55a22542be09e6586988f234a37b68",
    "date": "2026-12-28"
  },
  "asBuilt": {
    "sha": "49de9f355a887e89abf6bb86895eeca8dbc98e00",
    "merge": "49de9f355a887e89abf6bb86895eeca8dbc98e00",
    "pr": 132,
    "date": "2026-12-29",
    "at": "2026-12-29T04:59:07Z",
    "footprint": {
      "computed": {
        "base": "f60d01d",
        "merge": "49de9f3",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 67,
        "add": 39190,
        "del": 1405,
        "byKind": {
          "code": {
            "files": 10,
            "add": 1074,
            "del": 0
          },
          "tests": {
            "files": 14,
            "add": 1439,
            "del": 0
          },
          "dump": {
            "files": 1,
            "add": 120,
            "del": 0
          },
          "documents": {
            "files": 10,
            "add": 2581,
            "del": 5
          },
          "boards": {
            "files": 32,
            "add": 33976,
            "del": 1400
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 39,
          "add": 36540,
          "del": 1403,
          "kinds": {
            "documents": 2567,
            "boards": 35376
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 22,
              "add": 29277,
              "del": 1167,
              "kinds": {
                "documents": 2567,
                "boards": 27877
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 16,
                  "add": 25248,
                  "del": 663,
                  "kinds": {
                    "documents": 2567,
                    "boards": 23344
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/",
                      "files": 11,
                      "add": 24581,
                      "del": 627,
                      "kinds": {
                        "documents": 2557,
                        "boards": 22651
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 1,
                      "add": 6,
                      "del": 0,
                      "kinds": {
                        "documents": 6
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/94-bottools-and-magicbot/",
                  "files": 3,
                  "add": 57,
                  "del": 57,
                  "kinds": {
                    "boards": 114
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 17,
              "add": 7263,
              "del": 236,
              "kinds": {
                "boards": 7499
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/command-model/",
                  "files": 4,
                  "add": 6407,
                  "del": 0,
                  "kinds": {
                    "boards": 6407
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/settings/",
                  "files": 4,
                  "add": 184,
                  "del": 52,
                  "kinds": {
                    "boards": 236
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/storage/",
                  "files": 4,
                  "add": 76,
                  "del": 56,
                  "kinds": {
                    "boards": 132
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 25,
          "add": 2633,
          "del": 0,
          "kinds": {
            "code": 1074,
            "tests": 1439,
            "dump": 120
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 24,
              "add": 2513,
              "del": 0,
              "kinds": {
                "code": 1074,
                "tests": 1439
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 14,
                  "add": 1439,
                  "del": 0,
                  "kinds": {
                    "tests": 1439
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 14,
                      "add": 1439,
                      "del": 0,
                      "kinds": {
                        "tests": 1439
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 10,
                  "add": 1074,
                  "del": 0,
                  "kinds": {
                    "code": 1074
                  },
                  "system": "command-model",
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 10,
                      "add": 1074,
                      "del": 0,
                      "kinds": {
                        "code": 1074
                      },
                      "system": "command-model"
                    }
                  ]
                }
              ]
            },
            {
              "path": "bottools-core/api/",
              "files": 1,
              "add": 120,
              "del": 0,
              "kinds": {
                "dump": 120
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/dashboard.html",
          "add": 9301,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/index.html",
          "add": 4425,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/plan.js",
          "add": 3582,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/plan.json",
          "add": 3579,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/plan.md",
          "add": 2119,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/dashboard.html",
          "add": 1855,
          "del": 208,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/plan.js",
          "add": 1855,
          "del": 208,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/plan.json",
          "add": 1855,
          "del": 208,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/content.json",
          "add": 1830,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 1324,
          "del": 149,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 1324,
          "del": 149,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 1324,
          "del": 149,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 298,
          "del": 64,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionValues.kt",
          "add": 293,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 259,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 219,
          "del": 12,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 219,
          "del": 12,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 219,
          "del": 12,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/consequences.md",
          "add": 216,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/110-command-options/final-implementation.md",
          "add": 207,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionFactories.kt",
          "add": 199,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt",
          "add": 174,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt",
          "add": 168,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionTextsDeterministicTest.kt",
          "add": 156,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/workspace.dsl",
          "add": 141,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionNumbersDeterministicTest.kt",
          "add": 129,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/api/bottools-core.api",
          "add": 120,
          "del": 0,
          "bin": false,
          "kind": "dump",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/index.html",
          "add": 92,
          "del": 26,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionIdsDeterministicTest.kt",
          "add": 117,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/option/OptionsGatingTest.kt",
          "add": 117,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/ArgumentError.kt",
          "add": 110,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKey.kt",
          "add": 103,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/option/OptionPrivacyNonFunctionalTest.kt",
          "add": 95,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/content.json",
          "add": 80,
          "del": 15,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ArgumentErrorTest.kt",
          "add": 93,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/option/OptionsJdaIntegrationTest.kt",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/RawValue.kt",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionsSurfaceTest.kt",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/ArgumentErrorTextsDeterministicTest.kt",
          "add": 76,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/MentionableId.kt",
          "add": 71,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionSpec.kt",
          "add": 71,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/option/BoundOptions.kt",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/index.html",
          "add": 38,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKind.kt",
          "add": 55,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/Choice.kt",
          "add": 53,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 23,
          "del": 21,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/MentionableIdTest.kt",
          "add": 43,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt",
          "add": 42,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/content.json",
          "add": 25,
          "del": 16,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionBinding.kt",
          "add": 40,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        }
      ],
      "rest": {
        "files": 17,
        "add": 148,
        "del": 101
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
    "since": "2026-12-29T05:04:21Z",
    "updated": "2026-12-29T05:04:21Z",
    "detail": "Landed in PR #132.",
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
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "Texts and the keys",
        "state": "done",
        "rows": [
          "option-key",
          "option-factories",
          "text-option",
          "refinements",
          "binding",
          "argument-error",
          "option-tests",
          "abi-dump-and-version"
        ],
        "brief": "A text option is declared, refined and read, and every failure of an argument has its type",
        "kind": "work",
        "steps": [
          {
            "id": "values",
            "name": "OptionKind, Choice and RawValue",
            "state": "done",
            "finished": "2026-12-29T03:08:20Z"
          },
          {
            "id": "keys",
            "name": "OptionKey, OptionSpec and OptionValues for texts",
            "state": "done",
            "finished": "2026-12-29T03:08:26Z"
          },
          {
            "id": "failures",
            "name": "ArgumentError",
            "state": "done",
            "finished": "2026-12-29T03:08:31Z"
          },
          {
            "id": "reading",
            "name": "the binding, stringOption and textOption",
            "state": "done",
            "finished": "2026-12-29T03:09:16Z"
          },
          {
            "id": "tests",
            "name": "the shared support and the classes for texts, keys and failures",
            "state": "done",
            "finished": "2026-12-29T03:11:00Z"
          }
        ],
        "started": "2026-12-29T03:05:43Z",
        "finished": "2026-12-29T03:11:00Z",
        "report": "A text option is declared, refined and read, and every failure of an argument has its type. The package com.spartanlabs.bottools.command.option holds the option keys, the choices, the failures and the binding of one value; the ABI dump grows from 766 to 850 lines, with no line changed. The module's check passes with 810 tests, 34 of them new."
      },
      {
        "id": "s2",
        "name": "Numbers, and yes or no",
        "state": "done",
        "rows": [
          "option-factories",
          "refinements",
          "binding",
          "option-tests",
          "abi-dump-and-version"
        ],
        "brief": "Whole numbers, numbers and yes or no are read from both forms, inside their bounds",
        "kind": "work",
        "steps": [
          {
            "id": "values",
            "name": "whole numbers, numbers and yes or no",
            "state": "done",
            "finished": "2026-12-29T03:11:14Z"
          },
          {
            "id": "factories",
            "name": "integerOption, numberOption and booleanOption",
            "state": "done",
            "finished": "2026-12-29T03:11:21Z"
          },
          {
            "id": "tests",
            "name": "the number tables, yes or no and the grown classes",
            "state": "done",
            "finished": "2026-12-29T03:12:00Z"
          }
        ],
        "started": "2026-12-29T03:11:00Z",
        "finished": "2026-12-29T03:12:00Z",
        "report": "Whole numbers, numbers and yes or no are declared by their own factories and read from what is sent and from what is typed, inside their bounds. The ABI dump grows from 850 to 857 lines, with no line changed. The module's check passes with 825 tests, 15 more than after the first stage."
      },
      {
        "id": "s3",
        "name": "People, roles, channels and files",
        "state": "done",
        "rows": [
          "option-factories",
          "refinements",
          "ids-as-values",
          "binding",
          "option-tests",
          "abi-dump-and-version"
        ],
        "brief": "An option yields the id of a person, a role or a channel, or an attached file",
        "kind": "work",
        "steps": [
          {
            "id": "types",
            "name": "MentionableId and orInvoker",
            "state": "done",
            "finished": "2026-12-29T03:12:14Z"
          },
          {
            "id": "values",
            "name": "ids, channels, mentionables and files",
            "state": "done",
            "finished": "2026-12-29T03:12:21Z"
          },
          {
            "id": "factories",
            "name": "userOption, roleOption, channelOption, mentionableOption and attachmentOption",
            "state": "done",
            "finished": "2026-12-29T03:12:27Z"
          },
          {
            "id": "tests",
            "name": "MentionableIdTest, the id tables and the JDA integration",
            "state": "done",
            "finished": "2026-12-29T03:13:06Z"
          }
        ],
        "started": "2026-12-29T03:12:00Z",
        "finished": "2026-12-29T03:13:06Z",
        "report": "Options yield the id of a person, a role or a channel, a mention of a person or a role, or an attached file, and an option that takes a person can fall back to the invoking one. All eleven factories exist, and the ABI dump has its final 886 lines, with no line changed. The module's check passes with 843 tests, 18 more than after the second stage."
      },
      {
        "id": "s4",
        "name": "Smoke, surface, texts and privacy",
        "state": "done",
        "rows": [
          "option-key",
          "option-factories",
          "text-option",
          "refinements",
          "ids-as-values",
          "binding",
          "argument-error",
          "option-tests"
        ],
        "brief": "Every factory passes a smoke run, the messages are fixed, and no failure holds what was typed",
        "kind": "work",
        "steps": [
          {
            "id": "smoke",
            "name": "the gating class",
            "state": "done",
            "finished": "2026-12-29T03:13:22Z"
          },
          {
            "id": "surface",
            "name": "the reflection class",
            "state": "done",
            "finished": "2026-12-29T03:13:31Z"
          },
          {
            "id": "texts",
            "name": "the messages",
            "state": "done",
            "finished": "2026-12-29T03:13:40Z"
          },
          {
            "id": "privacy",
            "name": "the nonfunctional class",
            "state": "done",
            "finished": "2026-12-29T03:14:05Z"
          }
        ],
        "started": "2026-12-29T03:13:06Z",
        "finished": "2026-12-29T03:14:05Z",
        "report": "Each factory passes a smoke run in both forms, the public functions are pinned to the eleven factories and orInvoker, every message is pinned word for word, and no failure or key holds what was typed or an option's default. The module's check passes with 863 tests in 121 classes, 87 of the tests new since the change began."
      },
      {
        "id": "s5",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "The repository's documents describe the options",
        "kind": "work",
        "steps": [
          {
            "id": "documents",
            "name": "README.md, CHANGELOG.md and CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-29T03:14:20Z"
          }
        ],
        "started": "2026-12-29T03:14:05Z",
        "finished": "2026-12-29T03:14:20Z",
        "report": "The README says what the options are and that nothing takes them yet, the CHANGELOG has one entry under Unreleased, Added, and CONTRIBUTING names them in the module table's bottools-core row."
      },
      {
        "id": "s6",
        "name": "Proof",
        "state": "done",
        "rows": [
          "option-tests",
          "abi-dump-and-version"
        ],
        "brief": "The module and the API reference pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "core",
            "name": "check bottools-core",
            "state": "done",
            "finished": "2026-12-29T03:15:04Z"
          },
          {
            "id": "sets",
            "name": "run each set's task",
            "state": "done",
            "finished": "2026-12-29T03:15:26Z"
          },
          {
            "id": "reference",
            "name": "check the umbrella's jars and the aggregated reference",
            "state": "done",
            "finished": "2026-12-29T03:15:59Z"
          }
        ],
        "started": "2026-12-29T03:14:20Z",
        "finished": "2026-12-29T03:15:59Z",
        "report": "On the finished code, the check of bottools-core passes with 863 tests in 121 classes, none failed or skipped: gating 73, component 594, deterministic 140, integration 26 and nonfunctional 30. Each set also passes on its own, and the umbrella's sources and javadoc jars and the root API reference hold the new package.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-29T05:04:21Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-28T23:24:28Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-28T23:24:28Z",
          "ended": "2026-12-29T00:13:45Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-28T23:24:28Z"
          },
          "detail": "The unit's part of the command model's design is checked against the library as it is now.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-28T23:24:28Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-28T23:24:28Z"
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
          },
          "held": true,
          "asked": [
            {
              "text": "How does a definition spell an option's bounds, and that it is optional, has a default, or defaults to the person who ran the command?",
              "options": [
                "Everything is a call on the key",
                "Bounds are factory parameters and presence is a call",
                "Everything is a factory parameter"
              ],
              "answer": "Bounds are parameters of the factory, and presence is a call on the key.",
              "asked": "2026-12-29T00:13:45Z",
              "answered": "2026-12-29T01:34:19Z"
            },
            {
              "text": "What is a fixed choice of an option made of?",
              "options": [
                "The name shown and the value the handler gets",
                "The name shown and the text Discord sends",
                "The name, the text Discord sends and the value"
              ],
              "answer": "The name shown and the value the handler gets.",
              "asked": "2026-12-29T00:13:45Z",
              "answered": "2026-12-29T01:34:19Z"
            },
            {
              "text": "What does integerOption yield when no range is given?",
              "options": [
                "Long",
                "Int"
              ],
              "answer": "A `Long`.",
              "asked": "2026-12-29T00:13:45Z",
              "answered": "2026-12-29T01:34:19Z"
            },
            {
              "text": "Does channelOption take JDA's ChannelType, or channel kinds of the library's own?",
              "options": [
                "JDA's ChannelType",
                "An enumeration of the library's own"
              ],
              "answer": "JDA's `ChannelType`.",
              "asked": "2026-12-29T00:13:45Z",
              "answered": "2026-12-29T01:34:19Z"
            }
          ]
        },
        {
          "since": "2026-12-29T01:34:19Z",
          "ended": "2026-12-29T03:04:41Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-29T03:03:16Z"
          },
          "detail": "The consequences record that nothing published changes, what each later unit takes from an option, ten known gaps, four open assumptions, and the follow-ups that are left, `mapFailure` among them.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-28T23:24:28Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-28T23:24:28Z",
                "finished": "2026-12-29T02:06:33Z",
                "report": "The options stand as designed: nothing of the command model is built yet, the codecs and ids they attach to are as the design cites them, and their signatures compile and pass the module's check against the library and JDA 6.7.0."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-29T02:06:33Z",
                "finished": "2026-12-29T02:26:30Z",
                "report": "The plan is drafted: ten source files, 87 test cases in 13 classes, six stages, and what each later part takes from an option."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-29T02:26:30Z",
                "finished": "2026-12-29T02:49:56Z",
                "report": "The planned code and its 87 test cases pass in a trial build beside the module's 776 existing tests; the check gave an unparseable number its declared bounds as properties, and corrected how a later factory parameter keeps compiled callers, which tests run, and which unit names the candidates of an unknown subcommand.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-29T02:49:56Z",
                "finished": "2026-12-29T03:03:16Z",
                "report": "The consequences record that nothing published changes, what each later unit takes from an option, ten known gaps, four open assumptions, and the follow-ups that are left, `mapFailure` among them."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-29T03:03:16Z",
                "finished": "2026-12-29T03:04:41Z",
                "report": "The plan and its consequences are complete: a new package of option keys, factories, one binding function and the failures of an argument, built in six stages."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-29T03:04:41Z",
          "ended": "2026-12-29T03:05:43Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-29T03:04:41Z"
          },
          "detail": "The plan and its consequences are complete: a new package of option keys, factories, one binding function and the failures of an argument, built in six stages.",
          "branch": "feat/issue-110-command-options"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-29T03:05:43Z",
          "ended": "2026-12-29T03:16:40Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T03:15:59Z",
            "note": "s6 reported done; Quality Review next"
          },
          "detail": "On the finished code, the check of bottools-core passes with 863 tests in 121 classes, none failed or skipped: gating 73, component 594, deterministic 140, integration 26 and nonfunctional 30. Each set also passes on its own, and the umbrella's sources and javadoc jars and the root API reference hold the new package.",
          "stages": [
            {
              "id": "s1",
              "name": "Texts and the keys",
              "state": "done",
              "rows": [
                "option-key",
                "option-factories",
                "text-option",
                "refinements",
                "binding",
                "argument-error",
                "option-tests",
                "abi-dump-and-version"
              ],
              "brief": "A text option is declared, refined and read, and every failure of an argument has its type",
              "kind": "work",
              "steps": [
                {
                  "id": "values",
                  "name": "OptionKind, Choice and RawValue",
                  "state": "done",
                  "finished": "2026-12-29T03:08:20Z"
                },
                {
                  "id": "keys",
                  "name": "OptionKey, OptionSpec and OptionValues for texts",
                  "state": "done",
                  "finished": "2026-12-29T03:08:26Z"
                },
                {
                  "id": "failures",
                  "name": "ArgumentError",
                  "state": "done",
                  "finished": "2026-12-29T03:08:31Z"
                },
                {
                  "id": "reading",
                  "name": "the binding, stringOption and textOption",
                  "state": "done",
                  "finished": "2026-12-29T03:09:16Z"
                },
                {
                  "id": "tests",
                  "name": "the shared support and the classes for texts, keys and failures",
                  "state": "done",
                  "finished": "2026-12-29T03:11:00Z"
                }
              ],
              "started": "2026-12-29T03:05:43Z",
              "finished": "2026-12-29T03:11:00Z",
              "report": "A text option is declared, refined and read, and every failure of an argument has its type. The package com.spartanlabs.bottools.command.option holds the option keys, the choices, the failures and the binding of one value; the ABI dump grows from 766 to 850 lines, with no line changed. The module's check passes with 810 tests, 34 of them new."
            },
            {
              "id": "s2",
              "name": "Numbers, and yes or no",
              "state": "done",
              "rows": [
                "option-factories",
                "refinements",
                "binding",
                "option-tests",
                "abi-dump-and-version"
              ],
              "brief": "Whole numbers, numbers and yes or no are read from both forms, inside their bounds",
              "kind": "work",
              "steps": [
                {
                  "id": "values",
                  "name": "whole numbers, numbers and yes or no",
                  "state": "done",
                  "finished": "2026-12-29T03:11:14Z"
                },
                {
                  "id": "factories",
                  "name": "integerOption, numberOption and booleanOption",
                  "state": "done",
                  "finished": "2026-12-29T03:11:21Z"
                },
                {
                  "id": "tests",
                  "name": "the number tables, yes or no and the grown classes",
                  "state": "done",
                  "finished": "2026-12-29T03:12:00Z"
                }
              ],
              "started": "2026-12-29T03:11:00Z",
              "finished": "2026-12-29T03:12:00Z",
              "report": "Whole numbers, numbers and yes or no are declared by their own factories and read from what is sent and from what is typed, inside their bounds. The ABI dump grows from 850 to 857 lines, with no line changed. The module's check passes with 825 tests, 15 more than after the first stage."
            },
            {
              "id": "s3",
              "name": "People, roles, channels and files",
              "state": "done",
              "rows": [
                "option-factories",
                "refinements",
                "ids-as-values",
                "binding",
                "option-tests",
                "abi-dump-and-version"
              ],
              "brief": "An option yields the id of a person, a role or a channel, or an attached file",
              "kind": "work",
              "steps": [
                {
                  "id": "types",
                  "name": "MentionableId and orInvoker",
                  "state": "done",
                  "finished": "2026-12-29T03:12:14Z"
                },
                {
                  "id": "values",
                  "name": "ids, channels, mentionables and files",
                  "state": "done",
                  "finished": "2026-12-29T03:12:21Z"
                },
                {
                  "id": "factories",
                  "name": "userOption, roleOption, channelOption, mentionableOption and attachmentOption",
                  "state": "done",
                  "finished": "2026-12-29T03:12:27Z"
                },
                {
                  "id": "tests",
                  "name": "MentionableIdTest, the id tables and the JDA integration",
                  "state": "done",
                  "finished": "2026-12-29T03:13:06Z"
                }
              ],
              "started": "2026-12-29T03:12:00Z",
              "finished": "2026-12-29T03:13:06Z",
              "report": "Options yield the id of a person, a role or a channel, a mention of a person or a role, or an attached file, and an option that takes a person can fall back to the invoking one. All eleven factories exist, and the ABI dump has its final 886 lines, with no line changed. The module's check passes with 843 tests, 18 more than after the second stage."
            },
            {
              "id": "s4",
              "name": "Smoke, surface, texts and privacy",
              "state": "done",
              "rows": [
                "option-key",
                "option-factories",
                "text-option",
                "refinements",
                "ids-as-values",
                "binding",
                "argument-error",
                "option-tests"
              ],
              "brief": "Every factory passes a smoke run, the messages are fixed, and no failure holds what was typed",
              "kind": "work",
              "steps": [
                {
                  "id": "smoke",
                  "name": "the gating class",
                  "state": "done",
                  "finished": "2026-12-29T03:13:22Z"
                },
                {
                  "id": "surface",
                  "name": "the reflection class",
                  "state": "done",
                  "finished": "2026-12-29T03:13:31Z"
                },
                {
                  "id": "texts",
                  "name": "the messages",
                  "state": "done",
                  "finished": "2026-12-29T03:13:40Z"
                },
                {
                  "id": "privacy",
                  "name": "the nonfunctional class",
                  "state": "done",
                  "finished": "2026-12-29T03:14:05Z"
                }
              ],
              "started": "2026-12-29T03:13:06Z",
              "finished": "2026-12-29T03:14:05Z",
              "report": "Each factory passes a smoke run in both forms, the public functions are pinned to the eleven factories and orInvoker, every message is pinned word for word, and no failure or key holds what was typed or an option's default. The module's check passes with 863 tests in 121 classes, 87 of the tests new since the change began."
            },
            {
              "id": "s5",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "The repository's documents describe the options",
              "kind": "work",
              "steps": [
                {
                  "id": "documents",
                  "name": "README.md",
                  "state": "done",
                  "finished": "2026-12-29T03:14:20Z"
                }
              ],
              "started": "2026-12-29T03:14:05Z",
              "finished": "2026-12-29T03:14:20Z",
              "report": "The README says what the options are and that nothing takes them yet, the CHANGELOG has one entry under Unreleased, Added, and CONTRIBUTING names them in the module table's bottools-core row."
            },
            {
              "id": "s6",
              "name": "Proof",
              "state": "done",
              "rows": [
                "option-tests",
                "abi-dump-and-version"
              ],
              "brief": "The module and the API reference pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core",
                  "state": "done",
                  "finished": "2026-12-29T03:15:04Z"
                },
                {
                  "id": "sets",
                  "name": "run each set's task",
                  "state": "done",
                  "finished": "2026-12-29T03:15:26Z"
                },
                {
                  "id": "reference",
                  "name": "check the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-29T03:15:59Z"
                }
              ],
              "started": "2026-12-29T03:14:20Z",
              "finished": "2026-12-29T03:15:59Z",
              "report": "On the finished code, the check of bottools-core passes with 863 tests in 121 classes, none failed or skipped: gating 73, component 594, deterministic 140, integration 26 and nonfunctional 30. Each set also passes on its own, and the umbrella's sources and javadoc jars and the root API reference hold the new package.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-29T03:16:40Z",
          "ended": "2026-12-29T03:19:57Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T03:16:40Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T03:19:57Z",
              "findings": {
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 4,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "note": "All 863 tests of `bottools-core` pass, and the code has no finding. The five findings are gaps in the tests, four of them minor: the gating set, the quick smoke check, covers too little; no case has a role id that is not equal, a choice name outside ASCII, or minus zero typed where zero is a choice; and some test names do not state the behaviour they check. They touch the tests of the options. A second review follows the fixes."
            }
          ]
        },
        {
          "since": "2026-12-29T03:21:57Z",
          "ended": "2026-12-29T03:27:34Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T03:21:57Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-29",
              "at": "2026-12-29T03:27:34Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "note": "No finding, neither in the tests nor in the code. All 867 tests of `bottools-core` pass, and the changed tests fail when the behaviour they cover is broken."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-29T03:19:57Z",
          "ended": "2026-12-29T03:21:57Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T03:21:55Z",
            "note": "s6"
          },
          "detail": "The five gaps in the tests are closed, with four new cases, two wider ones and ten names that state the behaviour. The check of bottools-core passes with 867 tests in 121 classes, none failed or skipped. No production code changed.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-29T03:21:55Z",
                "report": "The five gaps in the tests are closed, with four new cases, two wider ones and ten names that state the behaviour. The check of bottools-core passes with 867 tests in 121 classes, none failed or skipped. No production code changed."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-29T03:21:55Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T03:19:57Z",
              "findings": {
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 4,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "note": "All 863 tests of `bottools-core` pass, and the code has no finding. The five findings are gaps in the tests, four of them minor: the gating set, the quick smoke check, covers too little; no case has a role id that is not equal, a choice name outside ASCII, or minus zero typed where zero is a choice; and some test names do not state the behaviour they check. They touch the tests of the options. A second review follows the fixes."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-29T03:27:34Z",
          "ended": "2026-12-29T04:26:19Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-29T04:26:15Z",
            "note": "4 of 7 stages done"
          },
          "detail": "Document: 4 of 7 stages done; Reconcile plan current.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-29T03:27:58Z",
                "finished": "2026-12-29T03:39:19Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-29T03:39:19Z",
                "finished": "2026-12-29T03:55:14Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-29T03:55:14Z",
                "finished": "2026-12-29T03:55:57Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "current",
                "started": "2026-12-29T03:55:57Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-29T04:25:27Z",
                "finished": "2026-12-29T04:26:15Z"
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
          },
          "held": true,
          "asked": [
            {
              "text": "Should the consequences document of #64 get a dated note that the second call site of mapFailure has arrived with #110?",
              "options": [
                "Add the note",
                "Leave the document as it is"
              ],
              "answer": null,
              "asked": "2026-12-29T04:26:19Z",
              "answered": "2026-12-29T04:31:40Z"
            }
          ]
        },
        {
          "since": "2026-12-29T04:31:40Z",
          "ended": "2026-12-29T04:51:25Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-29T04:49:30Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-29T03:27:58Z",
                "finished": "2026-12-29T03:39:19Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-29T03:39:19Z",
                "finished": "2026-12-29T03:55:14Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-29T03:55:14Z",
                "finished": "2026-12-29T03:55:57Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-29T03:55:57Z",
                "finished": "2026-12-29T04:31:51Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-29T04:25:27Z",
                "finished": "2026-12-29T04:26:15Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-29T04:33:28Z",
                "finished": "2026-12-29T04:45:06Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-29T04:45:06Z",
                "finished": "2026-12-29T04:49:30Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-29T04:51:25Z",
          "ended": "2026-12-29T04:52:21Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-29T04:51:25Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-29T04:52:21Z",
          "ended": "2026-12-29T05:04:21Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-29T05:00:28Z"
          },
          "detail": "Landed in PR #132."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T03:19:57Z",
        "findings": {
          "test": 5,
          "code": 0
        },
        "severity": {
          "minor": 4,
          "other": 1
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "note": "All 863 tests of `bottools-core` pass, and the code has no finding. The five findings are gaps in the tests, four of them minor: the gating set, the quick smoke check, covers too little; no case has a role id that is not equal, a choice name outside ASCII, or minus zero typed where zero is a choice; and some test names do not state the behaviour they check. They touch the tests of the options. A second review follows the fixes."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-29",
        "at": "2026-12-29T03:27:34Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "note": "No finding, neither in the tests nor in the code. All 867 tests of `bottools-core` pass, and the changed tests fail when the behaviour they cover is broken."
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
        "text": "How does a definition spell an option's bounds, and that it is optional, has a default, or defaults to the person who ran the command?",
        "options": [
          "Everything is a call on the key",
          "Bounds are factory parameters and presence is a call",
          "Everything is a factory parameter"
        ],
        "answer": "Bounds are parameters of the factory, and presence is a call on the key.",
        "asked": "2026-12-29T00:13:45Z",
        "answered": "2026-12-29T01:34:19Z"
      },
      {
        "step": "plan",
        "text": "What is a fixed choice of an option made of?",
        "options": [
          "The name shown and the value the handler gets",
          "The name shown and the text Discord sends",
          "The name, the text Discord sends and the value"
        ],
        "answer": "The name shown and the value the handler gets.",
        "asked": "2026-12-29T00:13:45Z",
        "answered": "2026-12-29T01:34:19Z"
      },
      {
        "step": "plan",
        "text": "What does integerOption yield when no range is given?",
        "options": [
          "Long",
          "Int"
        ],
        "answer": "A `Long`.",
        "asked": "2026-12-29T00:13:45Z",
        "answered": "2026-12-29T01:34:19Z"
      },
      {
        "step": "plan",
        "text": "Does channelOption take JDA's ChannelType, or channel kinds of the library's own?",
        "options": [
          "JDA's ChannelType",
          "An enumeration of the library's own"
        ],
        "answer": "JDA's `ChannelType`.",
        "asked": "2026-12-29T00:13:45Z",
        "answered": "2026-12-29T01:34:19Z"
      },
      {
        "step": "document",
        "text": "Should the consequences document of #64 get a dated note that the second call site of mapFailure has arrived with #110?",
        "options": [
          "Add the note",
          "Leave the document as it is"
        ],
        "answer": null,
        "asked": "2026-12-29T04:26:19Z",
        "answered": "2026-12-29T04:31:40Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-29T00:13:45Z",
        "ended": "2026-12-29T01:34:19Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-29T04:26:19Z",
        "ended": "2026-12-29T04:31:40Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-29T03:27:58Z",
          "finished": "2026-12-29T03:39:19Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-29T03:39:19Z",
          "finished": "2026-12-29T03:55:14Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-29T03:55:14Z",
          "finished": "2026-12-29T03:55:57Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-29T03:55:57Z",
          "finished": "2026-12-29T04:31:51Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-29T04:25:27Z",
          "finished": "2026-12-29T04:26:15Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T04:33:28Z",
          "finished": "2026-12-29T04:45:06Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T04:45:06Z",
          "finished": "2026-12-29T04:49:30Z"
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
      "note": "written on this board at sized from #5's research summary, its findings on the old command kinds, on suggestions and on testing without Discord, and architecture §2.1, with this unit's row in §13.1"
    },
    {
      "column": "considered",
      "label": "Architecture final, in #5's run",
      "date": "2026-12-28",
      "ref": "../architecture.md",
      "note": "the options #5's architecture weighed for this unit: §7.1, its alternatives (§12) and its settled consideration on what a person, a role and a channel option yield (§15), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "six stages, from texts and the keys to a last one that proves the module and the API reference, with the consequences; the plan adds the options it weighed on a factory that throws, an option kind of an application's own, a parser's exception, a length on `textOption`, the library's own kinds of channel, how the binding reads, the range in a failure, the tests, a table row for logging, the sealed base and a source of suggestions"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-29",
      "ref": "PR #132",
      "note": "merged as 49de9f3"
    }
  ],
  "trail": [
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (Four details of the options' public API are open: how bounds and presence are spelled, what a choice is made of, the type of a whole number with no range, and the type for channel kinds.)"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The options stand as designed: nothing of the command model is built yet, the codecs and ids they attach to are as the design cites them, and their signatures compile and pass the module's check against the library and JDA 6.7.0."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: ten source files, 87 test cases in 13 classes, six stages, and what each later part takes from an option."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The planned code and its 87 test cases pass in a trial build beside the module's 776 existing tests; the check gave an unparseable number its declared bounds as properties, and corrected how a later factory parameter keeps compiled callers, which tests run, and which unit names the candidates of an unknown subcommand."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record that nothing published changes, what each later unit takes from an option, ten known gaps, four open assumptions, and the follow-ups that are left, `mapFailure` among them."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Branch `feat/issue-110-command-options` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s1 done; s2 current: Numbers, and yes or no"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s2 done; s3 current: People, roles, channels and files"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s3 done; s4 current: Smoke, surface, texts and privacy"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s4 done; s5 current: Documents"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "s5 done; s6 current: Proof"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: changes requested, 5 findings (4 minor, 1 other; 5 test)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Correction: s6"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Implementation done (6 stages)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile plan, README and CHANGELOG in parallel"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (whether the consequences document of #64 gets a dated note on the mapFailure helper)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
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
      "label": "Landed in PR #132, merge 49de9f3",
      "ref": "PR #132"
    }
  ],
  "rows": [
    {
      "id": "option-key",
      "group": "Code",
      "name": "The option key",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.option`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing stands for one declared argument of a command. The old `Option` is JDA's own `OptionData` under another name, and a handler reads a value back by the option's name, may get nothing, and picks the value's type itself.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Option.kt:6` — the old option extends JDA's `OptionData`",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:365` — a value is looked up by the option's name and can be `null`",
          "`legacy/src/main/kotlin/bottools/plugins/reactionroles/AddReactionRole.kt:25` — the handler asserts that the option is there and converts it to a role"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.2",
        "link": "../research/old-archetypes-and-blast-radius.md#option-coptionkt6"
      },
      "options": [
        {
          "id": "immutable-typed-key",
          "name": "An immutable typed key with an explicit name, in two kinds: one whose value is always there, read as `context[option]`, and one that may be absent, read as `context.optional(option)`",
          "verdict": "accepted",
          "why": "The definition holds the key and each invocation holds its values, so one definition serves invocations that run at the same time. The key's type says whether a value is always there.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-options",
          "signature": "public sealed class OptionKey<T : Any>"
        },
        {
          "id": "delegates",
          "name": "Options as delegates (`val city by stringOption(…)`)",
          "verdict": "declined",
          "why": "The property looks as if it held the value of one invocation. Clikt's delegates do hold it, which is why its command objects serve one parse at a time.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "inferred-name",
          "name": "An option's name taken from its Kotlin property",
          "verdict": "declined",
          "why": "A rename in the code would then rename the option people see in Discord.",
          "source": "../../research/idiomatic-kotlin-api-shape.md F3",
          "link": "../../research/idiomatic-kotlin-api-shape.md#f3-option-access-practice-inference"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An option is an immutable typed key: `Option<T>` when its value is always there, `OptionalOption<T>` when it may be absent.",
            "ref": "plan.md#53-the-keys",
            "excerpt": {
              "ref": "plan.md#53-the-keys",
              "heading": "5.3 The keys",
              "paragraph": "A key is one option of a command: a name, a description, the values it takes, its choices and what holds when nothing is given. It holds no value of an invocation.",
              "hash": "a80e89a734ff"
            }
          },
          {
            "text": "A key compares by identity, so two options declared alike are two keys.",
            "ref": "plan.md#53-the-keys",
            "excerpt": {
              "ref": "plan.md#53-the-keys",
              "heading": "5.3 The keys",
              "paragraph": "A key is one option of a command: a name, a description, the values it takes, its choices and what holds when nothing is given. It holds no value of an invocation.",
              "hash": "a80e89a734ff"
            }
          },
          {
            "text": "A key shows its name, its description and its `OptionKind`, while its bounds, choices and default stay internal.",
            "ref": "plan.md#53-the-keys",
            "excerpt": {
              "ref": "plan.md#53-the-keys",
              "heading": "5.3 The keys",
              "paragraph": "A key is one option of a command: a name, a description, the values it takes, its choices and what holds when nothing is given. It holds no value of an invocation.",
              "hash": "a80e89a734ff"
            }
          }
        ],
        "defense": "The key's type says whether a value is there, so a command cannot read an absent value as present. A key holds nothing of an invocation, which lets one declaration serve several commands and invocations that run at once. Keeping the bounds and the default internal leaves them free to change.",
        "steps": [
          {
            "id": "s1.values",
            "what": "Add `OptionKind`, with its mapping to Discord's own type of option kept internal.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKind.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-optionkindkt"
          },
          {
            "id": "s1.keys",
            "what": "Add `OptionKey`, `Option` and `OptionalOption`, over an internal description of what was declared.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKey.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionSpec.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-optionkeykt"
          },
          {
            "id": "s1.tests",
            "what": "Test what a key says of itself, its identity, its printed text and the copies it holds.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          }
        ],
        "tests": [
          "component — `OptionKeyTest` (new, 10 cases, shared): the name, the description and the kind, identity, the printed text without the default, and the copied lists",
          "nonfunctional — `OptionPrivacyNonFunctionalTest` (new, shared): a key prints nothing of its default"
        ],
        "risks": [
          "The names, the package and the file `OptionKey.kt` are fixed for good at the first release",
          "A new type of option at Discord adds a constant to `OptionKind`, and a `when` over it with no `else` then stops compiling"
        ],
        "source": "plan.md §5.3, §6.1, §6.2, §8.3, §9",
        "link": "plan.md#53-the-keys"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`Option<T>` and `OptionalOption<T>` were built over the sealed `OptionKey<T>`. A key cannot be changed: each presence call gives a new one.",
            "state": "as-planned"
          },
          {
            "text": "Neither kind of key defines an equality of its own, so two options declared alike are two keys.",
            "state": "as-planned"
          },
          {
            "text": "A key shows its name, its description and its `OptionKind`. Its bounds, choices and default stay in an internal description, and its printed text leaves the default out.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "option-factories",
      "group": "Code",
      "name": "The option factories",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.option`",
      "gap": {
        "kind": "missing",
        "summary": "No function makes an option of a given Discord type. The old `Option` takes its type as a word: it knows four of them, and any other word, a misspelled one included, silently becomes a text option.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Option.kt:11` — the type is matched as a word: `user`, `role`, `integer` or `channel`",
          "`legacy/src/main/kotlin/bottools/commands/Option.kt:17` — any other word becomes a text option",
          "`../../research/discord-platform-rules.md:93` — the option types Discord has"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.2",
        "link": "../research/old-archetypes-and-blast-radius.md#option-coptionkt6"
      },
      "options": [
        {
          "id": "named-factories",
          "name": "Top-level named factories, one for each option type: `stringOption`, `integerOption`, `numberOption`, `booleanOption`, `userOption`, `roleOption`, `channelOption`, `mentionableOption` and `attachmentOption`",
          "verdict": "accepted",
          "why": "A new kind of option arrives as a new factory, so both styles of definition get it and it reserves no name in any class.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-options"
        },
        {
          "id": "reified-factory",
          "name": "One `reified` factory that picks the Discord type from the Kotlin type",
          "verdict": "declined",
          "why": "The mapping is unsound, since a `Long` could be a whole number or an id, and a public inline function's body is compiled into the consumer's code.",
          "source": "../../research/idiomatic-kotlin-api-shape.md F3",
          "link": "../../research/idiomatic-kotlin-api-shape.md#f3-option-access-practice-inference"
        },
        {
          "id": "throwing-factories",
          "name": "A factory that throws for a faulty definition",
          "verdict": "declined",
          "why": "It reports one fault at a time, and in a property initializer it fails the construction of the class that declares it.",
          "link": "plan.md#510-faulty-definitions",
          "source": "plan.md §5.10"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Eleven top-level functions under ten names make the options.",
            "ref": "plan.md#54-the-factories",
            "excerpt": {
              "ref": "plan.md#54-the-factories",
              "heading": "5.4 The factories",
              "paragraph": "Every factory takes `name` and `description` first and returns an `Option`. None checks anything in the call.",
              "hash": "8b8120e2810a"
            }
          },
          {
            "text": "None of them is `inline` or `reified`.",
            "ref": "plan.md#511-tiers-and-linkage",
            "excerpt": {
              "ref": "plan.md#511-tiers-and-linkage",
              "heading": "5.11 Tiers and linkage",
              "paragraph": "Everything public here is Stable Core and carries no marker. Nothing is a Supported Extension. · The keys, `Choice` and the failures are final or sealed: an application's own type comes in through `TextParser`, which is a Supported Extension already. · `ArgumentError` is complete and exhaustive. A `when` over it needs no `else`. · `OptionKind` is not promised to stay complete: a later release can add a constant when Discord adds a type of option. · A later parameter of a factory is added as a last, defaulted one, which keeps every call in source compiling. Before the first release it needs …",
              "hash": "c29fa1af6356"
            }
          },
          {
            "text": "`integerOption` gives a `Long`, or an `Int` when its range is of `Int`.",
            "ref": "plan.md#54-the-factories",
            "excerpt": {
              "ref": "plan.md#54-the-factories",
              "heading": "5.4 The factories",
              "paragraph": "Every factory takes `name` and `description` first and returns an `Option`. None checks anything in the call.",
              "hash": "8b8120e2810a"
            }
          },
          {
            "text": "An option that declares no bounds takes Discord's, from JDA's own constants.",
            "ref": "plan.md#54-the-factories",
            "excerpt": {
              "ref": "plan.md#54-the-factories",
              "heading": "5.4 The factories",
              "paragraph": "Every factory takes `name` and `description` first and returns an `Option`. None checks anything in the call.",
              "hash": "8b8120e2810a"
            }
          },
          {
            "text": "A factory throws for no fault of a definition.",
            "ref": "plan.md#510-faulty-definitions",
            "excerpt": {
              "ref": "plan.md#510-faulty-definitions",
              "heading": "5.10 Faulty definitions",
              "paragraph": "A factory throws for no fault of a definition, and reading with such a key never throws. A command tree is checked as a whole when it is built, and every violation is returned at once (phase design §7.2). A throw at the factory would report one fault at a time and, in a property initializer, would fail the construction of the class that declares it. This departs from \"a programmer error throws\" of the error-handling principles, for that reason.",
              "hash": "d5ff25249d98"
            }
          }
        ],
        "defense": "One named function for each kind of value lets a bound be given only where it means something. The bounds of an option that declares none come from JDA's constants, so no number is written a second time. A tree reports every fault of its definitions at once when it is built, which a throw in one factory would prevent.",
        "steps": [
          {
            "id": "s1.reading",
            "what": "Add `stringOption` and `textOption`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionFactories.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-optionfactorieskt"
          },
          {
            "id": "s2.factories",
            "what": "Add both `integerOption`s, `numberOption` and `booleanOption`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionFactories.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-optionfactorieskt"
          },
          {
            "id": "s3.factories",
            "what": "Add `userOption`, `roleOption`, `channelOption`, `mentionableOption` and `attachmentOption`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionFactories.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-optionfactorieskt"
          },
          {
            "id": "s4.smoke",
            "what": "Test that each factory reads what Discord sends and what a person types for it.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/option/OptionsGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#82-gating-set"
          },
          {
            "id": "s4.surface",
            "what": "Test by reflection that the public functions are the eleven factories and `orInvoker`.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionsSurfaceTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          }
        ],
        "tests": [
          "gating — `OptionsGatingTest` (new, 3 cases): every factory reads a sent and a typed value, and a required option with nothing given fails",
          "component — `OptionsSurfaceTest` (new, 4 cases): the factories by name and parameter types, their default arguments, `orInvoker`, and the nine kinds in order",
          "component — `OptionBindingTest` (new, shared): a faulty definition is read and never throws",
          "integration — `OptionsJdaIntegrationTest` (new, shared): the bounds where none are declared are those of JDA's `OptionData`"
        ],
        "risks": [
          "A faulty definition goes unnoticed until #111 and #113 report it",
          "The file holds exactly as many functions as detekt allows, so a further factory in it meets that limit",
          "The file `OptionFactories.kt` is never renamed, because its JVM class is part of the binary surface"
        ],
        "source": "plan.md §5.4, §5.10, §6.6, §8.2, §9",
        "link": "plan.md#54-the-factories"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Eleven functions under ten names were built, from `stringOption` to `attachmentOption`, with `integerOption` in two overloads.",
            "state": "as-planned"
          },
          {
            "text": "None of the eleven is `inline` or `reified`.",
            "state": "as-planned"
          },
          {
            "text": "`integerOption` gives a `Long`, and its overload with a range of `Int` gives an `Int`.",
            "state": "as-planned"
          },
          {
            "text": "Without bounds of its own, an option takes Discord's lengths and numbers, read from the constants of JDA's `OptionData`.",
            "state": "as-planned"
          },
          {
            "text": "A factory checks nothing in the call, so a faulty definition makes a key too.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "text-option",
      "group": "Code",
      "name": "`textOption`, an option over a core parser",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.option`",
      "gap": {
        "kind": "missing",
        "summary": "Core already reads text into typed values, and no option can use it. A duration, an emoji, a setting's key or an enumeration of more than 25 entries has no Discord option type of its own, so each reaches a handler as plain text that the handler cuts up itself.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextParser.kt:31` — core's seam for reading text, which no option takes yet",
          "`legacy/src/main/kotlin/bottools/plugins/reactionroles/AddReactionRole.kt:21` — a handler splits an emoji out of the text of its option"
        ],
        "source": "../architecture.md §7.1",
        "link": "../architecture.md#71-options"
      },
      "options": [
        {
          "id": "over-text-parser",
          "name": "`textOption`, a text option whose value a core `TextParser` makes",
          "verdict": "accepted",
          "why": "It joins the command model to core's parsing vocabulary: any `TextParser` is enough, and a setting's own codec is one.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-options",
          "signature": "public fun <T : Any> textOption(name: String, description: String, parser: TextParser<T>, choices: List<Choice<T>> = emptyList(), greedy: Boolean = false): Option<T>"
        },
        {
          "id": "codec-describes-itself",
          "name": "A codec that says what it accepts, so that a setting's `set` derives its option",
          "verdict": "declined",
          "why": "It adds a member to a Supported Extension and to every supplied codec, and a derived option still needs a name and a description. All it saves is a range written twice.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "own-option-kind",
          "name": "An option kind of an application's own",
          "verdict": "declined",
          "why": "A `TextParser` in `textOption` is that already.",
          "link": "plan.md#no-option-kind-of-an-applications-own",
          "source": "plan.md §4"
        },
        {
          "id": "parser-exception-as-cause",
          "name": "The parser's exception kept as the cause",
          "verdict": "declined",
          "why": "An exception of a parser's own can quote what was typed.",
          "link": "plan.md#55-text-read-by-a-parser",
          "source": "plan.md §5.5"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`textOption` gives the value that a core `TextParser` reads from the text.",
            "ref": "plan.md#55-text-read-by-a-parser",
            "excerpt": {
              "ref": "plan.md#55-text-read-by-a-parser",
              "heading": "5.5 Text read by a parser",
              "paragraph": "`textOption` joins an option to core's parsing vocabulary: a duration, an enumeration, a setting's key or a setting's own codec is a `TextParser`, and so is a lambda.",
              "hash": "f3eb322a4b12"
            }
          },
          {
            "text": "The parser gets the text untrimmed, as it was given.",
            "ref": "plan.md#55-text-read-by-a-parser",
            "excerpt": {
              "ref": "plan.md#55-text-read-by-a-parser",
              "heading": "5.5 Text read by a parser",
              "paragraph": "`textOption` joins an option to core's parsing vocabulary: a duration, an enumeration, a setting's key or a setting's own codec is a `TextParser`, and so is a lambda.",
              "hash": "f3eb322a4b12"
            }
          },
          {
            "text": "A text the parser refuses is an `Unparseable` with the parser's own phrase, or with `a valid value` where it gives none.",
            "ref": "plan.md#55-text-read-by-a-parser",
            "excerpt": {
              "ref": "plan.md#55-text-read-by-a-parser",
              "heading": "5.5 Text read by a parser",
              "paragraph": "`textOption` joins an option to core's parsing vocabulary: a duration, an enumeration, a setting's key or a setting's own codec is a `TextParser`, and so is a lambda.",
              "hash": "f3eb322a4b12"
            }
          },
          {
            "text": "Discord is given a choice's name, because a parser reads a text and cannot write one.",
            "ref": "plan.md#55-text-read-by-a-parser",
            "excerpt": {
              "ref": "plan.md#55-text-read-by-a-parser",
              "heading": "5.5 Text read by a parser",
              "paragraph": "`textOption` joins an option to core's parsing vocabulary: a duration, an enumeration, a setting's key or a setting's own codec is a `TextParser`, and so is a lambda.",
              "hash": "f3eb322a4b12"
            }
          }
        ],
        "defense": "Core has one vocabulary for reading a type from text, and an option that takes a `TextParser` gives a command all of it. A setting, a configuration key and an option of one type then read the same spellings. The parser's own exception is dropped because it can quote what a person typed.",
        "steps": [
          {
            "id": "s1.keys",
            "what": "Add the way of reading that hands the text to the option's parser and restates its failure.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionValues.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#68-optionvalueskt"
          },
          {
            "id": "s1.reading",
            "what": "Add `textOption`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionFactories.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-optionfactorieskt"
          },
          {
            "id": "s1.tests",
            "what": "Test what a parser is given, what its failure becomes, and the choices of a parsed option.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#83-component-set"
          }
        ],
        "tests": [
          "component — `OptionBindingTest` (new, shared): the text reaches the parser as it was given, its failure gives its phrase or `a valid value` and is never the cause, and a throw passes through",
          "deterministic — `OptionTextsDeterministicTest` (new, shared): a parsed choice is found by its name or by the value its text reads as"
        ],
        "risks": [
          "A parser that throws breaks its contract, and the throw reaches the caller",
          "A parser that quotes its input in `expected` puts it into a message",
          "Choices of another type than the parser's compile where nothing declares the option's type or uses its value"
        ],
        "source": "plan.md §5.5, §6.6, §6.8, §8.3, §9",
        "link": "plan.md#55-text-read-by-a-parser"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`textOption` was built over a core `TextParser` and gives the value the parser reads.",
            "state": "as-planned"
          },
          {
            "text": "The parser is handed the text as it was given, untrimmed.",
            "state": "as-planned"
          },
          {
            "text": "A refused text became an `Unparseable` with the phrase of the parser's own failure, or with `a valid value` where that failure is of another type.",
            "state": "as-planned"
          },
          {
            "text": "The text Discord is given for a choice of a parsed option is the choice's name.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "refinements",
      "group": "Code",
      "name": "The options' refinements",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.option`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing states the limits of an option once for both forms. The old `Option` inherits JDA's choices and ranges, which the typed form's words never meet, and the one default it has, the invoker for a person, is a property of the running command and not of an option.",
        "evidence": [
          "`../research/old-archetypes-and-blast-radius.md:273` — the old option exposes JDA's choices and ranges",
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:36` — the typed form's words go to the handler as they are",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:67` — the first person option, or else the invoker"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.2",
        "link": "../research/old-archetypes-and-blast-radius.md#option-coptionkt6"
      },
      "options": [
        {
          "id": "refinements-on-the-factories",
          "name": "The refinements of the factories: at most 25 fixed choices, a range, a length, the kinds of channel, one greedy last text, a default, and the invoker as the default of a person option",
          "verdict": "accepted",
          "why": "A factory throws for no fault of a definition: a list of choices that Discord would refuse is a violation when the command tree is frozen.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-options"
        },
        {
          "id": "fixed-list-as-suggestions",
          "name": "A short fixed list offered as suggestions",
          "verdict": "declined",
          "why": "Discord enforces choices and the typed parser checks them. Suggestions are for a list of more than 25 entries, or one that depends on the server.",
          "source": "../research/README.md, Suggestions while typing",
          "link": "../research/README.md#suggestions-while-typing"
        },
        {
          "id": "length-on-text-option",
          "name": "A length on `textOption`",
          "verdict": "declined",
          "why": "Its parser bounds its text.",
          "link": "plan.md#no-length-on-textoption",
          "source": "plan.md §4"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Choices, a range, a length, the kinds of channel and the greedy last text are parameters of the factory that has them.",
            "ref": "plan.md#56-refinements",
            "excerpt": {
              "ref": "plan.md#56-refinements",
              "heading": "5.6 Refinements",
              "paragraph": "Bounds and choices are parameters of the factory that has them.",
              "hash": "c8b8e60fd758"
            }
          },
          {
            "text": "A choice is a `Choice(name, value)`, the name a person sees and the value the command gets.",
            "ref": "plan.md#56-refinements",
            "excerpt": {
              "ref": "plan.md#56-refinements",
              "heading": "5.6 Refinements",
              "paragraph": "Bounds and choices are parameters of the factory that has them.",
              "hash": "c8b8e60fd758"
            }
          },
          {
            "text": "Presence is a call on the key: `optional()`, `default(value)` or, for a person, `orInvoker()`.",
            "ref": "plan.md#56-refinements",
            "excerpt": {
              "ref": "plan.md#56-refinements",
              "heading": "5.6 Refinements",
              "paragraph": "Bounds and choices are parameters of the factory that has them.",
              "hash": "c8b8e60fd758"
            }
          },
          {
            "text": "The last of those calls decides.",
            "ref": "plan.md#56-refinements",
            "excerpt": {
              "ref": "plan.md#56-refinements",
              "heading": "5.6 Refinements",
              "paragraph": "Bounds and choices are parameters of the factory that has them.",
              "hash": "c8b8e60fd758"
            }
          }
        ],
        "defense": "A bound as a parameter of its factory cannot be given to an option it means nothing for. Presence is a call because it changes the key's type: `optional()` gives a key whose value may be absent. Both forms of a command read the same key, so its limits are stated once.",
        "steps": [
          {
            "id": "s1.values",
            "what": "Add `Choice`, a name and a value.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/Choice.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-choicekt"
          },
          {
            "id": "s1.keys",
            "what": "Add `optional()` and `default(value)`, and what stands in when nothing is given.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKey.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionSpec.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#67-optionspeckt"
          },
          {
            "id": "s3.types",
            "what": "Add `orInvoker()`, on an option that takes a person alone.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKey.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-optionkeykt"
          },
          {
            "id": "tests",
            "what": "Test the presence calls, a choice's equality and the matching of choices and lengths, as each stage adds them.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#84-deterministic-set"
          }
        ],
        "tests": [
          "component — `ChoiceTest` (new, 3 cases): equality, the hash and the printed text",
          "component — `OptionKeyTest` (new, shared): each presence call returns a new key, the last one decides, and a default is held when it is a choice or inside the bounds",
          "deterministic — `OptionTextsDeterministicTest` (new, 11 cases, shared): lengths in code points, and a choice found by its text, its name or its value"
        ],
        "risks": [
          "Two choice names equal in any ASCII case cannot both be typed by name",
          "A default or a choice of a mutable type is shared by every invocation",
          "A greedy option that is not the last is not noticed here",
          "Java code cannot call `default`, a keyword there"
        ],
        "source": "plan.md §5.6, §5.8, §6.3, §6.7, §9",
        "link": "plan.md#56-refinements"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The choices, the range, the length, the kinds of channel and the greedy last text were built as parameters of the factories that have them.",
            "state": "as-planned"
          },
          {
            "text": "`Choice(name, value)` was built, with equality by both.",
            "state": "as-planned"
          },
          {
            "text": "`optional()` and `default(value)` were built on `Option`, and `orInvoker()` on an option that takes a person alone.",
            "state": "as-planned"
          },
          {
            "text": "Each call replaces what the one before it said, so the last one decides.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "ids-as-values",
      "group": "Code",
      "name": "Ids as the values of a person, a role and a channel",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.option`",
      "gap": {
        "kind": "missing",
        "summary": "No option yields core's ids. The old commands take JDA's live objects out of the slash event, and the typed form drops every word that starts with `@` or `#` before a handler sees it.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/plugins/reactionroles/AddReactionRole.kt:25` — a role is read as JDA's object, from the slash event alone",
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:36` — words that start with `#` or `@` are dropped",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt:57` — core reads a person's id or mention already, and a channel's and a role's below it"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.3",
        "link": "../research/old-archetypes-and-blast-radius.md#33-other-code-in-legacy-that-the-command-model-replaces"
      },
      "options": [
        {
          "id": "ids",
          "name": "`UserId`, `RoleId` and `ChannelId`, with a person or a role from a mentionable option and JDA's attachment, which is data, from an attachment option",
          "verdict": "accepted",
          "why": "A role option fits a `Setting<RoleId>` by its type, the typed form needs no call to Discord and a test needs no mock. JDA's object is reached through the context's `native`, and a member that yields it can be added later without a break.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "jda-entities",
          "name": "JDA's entities",
          "verdict": "declined",
          "why": "The typed form would look every such argument up, a setting's `set` would map the entity back to the id it stores, and a test of any handler with such an option would need a mock. Once released, a move to ids is a major version.",
          "source": "../architecture.md §15",
          "link": "../architecture.md#15-considerations"
        },
        {
          "id": "own-channel-kinds",
          "name": "The library's own list of the kinds of channel",
          "verdict": "declined",
          "why": "It is a second list to keep equal to JDA's `ChannelType`, with a mapping to it, and a kind that Discord adds has to reach both.",
          "link": "plan.md#52-where-jda-is-visible",
          "source": "plan.md §5.2"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A person, a role and a channel are a `UserId`, a `RoleId` and a `ChannelId`.",
            "ref": "plan.md#57-ids-as-values",
            "excerpt": {
              "ref": "plan.md#57-ids-as-values",
              "heading": "5.7 Ids as values",
              "paragraph": "A person, a role and a channel are a `UserId`, a `RoleId` and a `ChannelId`:",
              "hash": "9a125d278bbf"
            }
          },
          {
            "text": "An option that takes either a person or a role gives a sealed `MentionableId`.",
            "ref": "plan.md#57-ids-as-values",
            "excerpt": {
              "ref": "plan.md#57-ids-as-values",
              "heading": "5.7 Ids as values",
              "paragraph": "A person, a role and a channel are a `UserId`, a `RoleId` and a `ChannelId`:",
              "hash": "9a125d278bbf"
            }
          },
          {
            "text": "A file is JDA's `Message.Attachment`, the same instance that was given.",
            "ref": "plan.md#57-ids-as-values",
            "excerpt": {
              "ref": "plan.md#57-ids-as-values",
              "heading": "5.7 Ids as values",
              "paragraph": "A person, a role and a channel are a `UserId`, a `RoleId` and a `ChannelId`:",
              "hash": "9a125d278bbf"
            }
          },
          {
            "text": "The kinds of channel an option takes are JDA's `ChannelType`.",
            "ref": "plan.md#52-where-jda-is-visible",
            "excerpt": {
              "ref": "plan.md#52-where-jda-is-visible",
              "heading": "5.2 Where JDA is visible",
              "paragraph": "These are the first main sources of `bottools-core` that import JDA: `OptionType`, `OptionData`, `ChannelType` and `Message.Attachment`.",
              "hash": "3e5b3d4a57e4"
            }
          }
        ],
        "defense": "An id is made with no connection, so typed text is read without a call to Discord and a test supplies one by hand. JDA shows in two places only, the kinds of channel and an attached file, and both are plain data. A list of channel kinds of the library's own would have to follow Discord beside JDA's.",
        "steps": [
          {
            "id": "s3.types",
            "what": "Add the sealed `MentionableId`, a person or a role.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/MentionableId.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-mentionableidkt"
          },
          {
            "id": "s3.values",
            "what": "Add the ways of reading a person, a role, a channel, either of the first two, and a file.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionValues.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#68-optionvalueskt"
          },
          {
            "id": "s3.tests",
            "what": "Test the ids and mentions, the kinds of channel, and the options against JDA.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/MentionableIdTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionIdsDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/option/OptionsJdaIntegrationTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`, `./gradlew :bottools-core:deterministicTest` and `./gradlew :bottools-core:integrationTest`",
            "link": "plan.md#85-integration-set"
          }
        ],
        "tests": [
          "component — `MentionableIdTest` (new, 3 cases): equality, the hash and the printed text of a person and of a role",
          "deterministic — `OptionIdsDeterministicTest` (new, 9 cases, shared): ids and mentions of each kind, a mentionable from a mention alone, and a sent channel of another kind refused",
          "integration — `OptionsJdaIntegrationTest` (new, 4 cases, shared): the kinds of channel JDA has for a server, and an attachment handed on as the same instance"
        ],
        "risks": [
          "A channel typed as an id or a mention is taken whatever its kind, because its id does not say it",
          "The names of the kinds of channel are English in every message"
        ],
        "source": "plan.md §5.2, §5.7, §5.8, §6.4, §8.5",
        "link": "plan.md#57-ids-as-values"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`userOption`, `roleOption` and `channelOption` give a `UserId`, a `RoleId` and a `ChannelId`.",
            "state": "as-planned"
          },
          {
            "text": "`mentionableOption` gives the sealed `MentionableId`, a `User` or a `Role`.",
            "state": "as-planned"
          },
          {
            "text": "`attachmentOption` gives the `Message.Attachment` it was handed, the same instance.",
            "state": "as-planned"
          },
          {
            "text": "`channelOption` takes a set of JDA's `ChannelType`. A channel whose kind is not known is accepted.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "binding",
      "group": "Code",
      "name": "The binding of one raw value",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.option`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing turns one raw value into an option's type. The old parser flattens every slash option to text and lowercases a typed message whole, so a handler gets words in place of values.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:53` — every slash option becomes text",
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:19` — a typed message is lowercased",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt:43` — core's spellings of a yes or no, which nothing of a command reads yet"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.3",
        "link": "../research/old-archetypes-and-blast-radius.md#33-other-code-in-legacy-that-the-command-model-replaces"
      },
      "options": [
        {
          "id": "pure-binding",
          "name": "One pure binding from a raw value to a `Result`, for the slash form and for typed text, through core's codecs",
          "verdict": "accepted",
          "why": "Text goes through the option's parser, a yes or no through the spellings of `TextCodecs.boolean`, and an id through the matching id codec. A pure function is tested with no stand-in for Discord.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-options",
          "signature": "internal fun <T : Any> OptionKey<T>.bind(raw: RawValue?, invoker: UserId): Result<T>"
        },
        {
          "id": "second-grammar",
          "name": "A grammar of the typed form's own for a yes or no and for an id",
          "verdict": "declined",
          "why": "`TextCodecs` holds both grammars already, so no second one is written.",
          "source": "../architecture.md §9.4",
          "link": "../architecture.md#94-adoption-verdicts"
        },
        {
          "id": "when-over-the-kind",
          "name": "A `when` over the option's kind",
          "verdict": "declined",
          "why": "It does not refine `T`, the type of the option's value.",
          "link": "plan.md#58-binding-one-value",
          "source": "plan.md §5.8"
        },
        {
          "id": "decimal-codec",
          "name": "A public codec for decimal numbers",
          "verdict": "declined",
          "why": "Nothing else needs one.",
          "link": "plan.md#no-public-codec-for-decimal-numbers",
          "source": "plan.md §4"
        },
        {
          "id": "map-failure",
          "name": "A `mapFailure` helper",
          "verdict": "declined",
          "why": "It would be a public function of `com.spartanlabs.bottools.result`, and this phase adds nothing to that package.",
          "link": "plan.md#no-mapfailure-helper",
          "source": "plan.md §4"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One internal function reads one raw value, typed or sent by Discord, to a `Result`.",
            "ref": "plan.md#58-binding-one-value",
            "excerpt": {
              "ref": "plan.md#58-binding-one-value",
              "heading": "5.8 Binding one value",
              "paragraph": "`OptionKey<T>.bind(raw, invoker): Result<T>` is the one internal reading. `raw` is a `RawValue`, typed text (`RawValue.Text`) or what Discord sent (`WholeNumber`, `Decimal`, `YesNo`, `User`, `Role`, `Channel`, `Attachment`), or `null` when nothing was given. Discord sends a text option's value as a text, so a text is read in one way for both forms. Nothing suspends, calls Discord or logs.",
              "hash": "88bed21adfb0"
            }
          },
          {
            "text": "Typed whole numbers, yes or no, and ids are read by the codecs of `TextCodecs`, which stay as they are.",
            "ref": "plan.md#58-binding-one-value",
            "excerpt": {
              "ref": "plan.md#58-binding-one-value",
              "heading": "5.8 Binding one value",
              "paragraph": "`OptionKey<T>.bind(raw, invoker): Result<T>` is the one internal reading. `raw` is a `RawValue`, typed text (`RawValue.Text`) or what Discord sent (`WholeNumber`, `Decimal`, `YesNo`, `User`, `Role`, `Channel`, `Attachment`), or `null` when nothing was given. Discord sends a text option's value as a text, so a text is read in one way for both forms. Nothing suspends, calls Discord or logs.",
              "hash": "88bed21adfb0"
            }
          },
          {
            "text": "The grammar of a typed decimal number lives beside the number option.",
            "ref": "plan.md#no-public-codec-for-decimal-numbers",
            "excerpt": {
              "ref": "plan.md#no-public-codec-for-decimal-numbers",
              "heading": "No public codec for decimal numbers",
              "paragraph": "Nothing else needs one. The grammar of a typed number lives beside the number option, and `TextCodecs` stays as it is.",
              "hash": "336f4929a3f0"
            }
          },
          {
            "text": "A choice is matched by the exact text Discord sends for it, then by its name, then by that text in any ASCII case, then by its value.",
            "ref": "plan.md#58-binding-one-value",
            "excerpt": {
              "ref": "plan.md#58-binding-one-value",
              "heading": "5.8 Binding one value",
              "paragraph": "`OptionKey<T>.bind(raw, invoker): Result<T>` is the one internal reading. `raw` is a `RawValue`, typed text (`RawValue.Text`) or what Discord sent (`WholeNumber`, `Decimal`, `YesNo`, `User`, `Role`, `Channel`, `Attachment`), or `null` when nothing was given. Discord sends a text option's value as a text, so a text is read in one way for both forms. Nothing suspends, calls Discord or logs.",
              "hash": "88bed21adfb0"
            }
          },
          {
            "text": "Where a person or a role can be given, only a mention is read, because a bare id does not say which it is.",
            "ref": "plan.md#58-binding-one-value",
            "excerpt": {
              "ref": "plan.md#58-binding-one-value",
              "heading": "5.8 Binding one value",
              "paragraph": "`OptionKey<T>.bind(raw, invoker): Result<T>` is the one internal reading. `raw` is a `RawValue`, typed text (`RawValue.Text`) or what Discord sent (`WholeNumber`, `Decimal`, `YesNo`, `User`, `Role`, `Channel`, `Attachment`), or `null` when nothing was given. Discord sends a text option's value as a text, so a text is read in one way for both forms. Nothing suspends, calls Discord or logs.",
              "hash": "88bed21adfb0"
            }
          }
        ],
        "defense": "One reading for both forms makes a value typed in a message and one picked at Discord end in the same value or the same kind of failure. The function is pure, so tables of inputs prove it. The codecs of core keep the grammars, and only a number with decimals needs one of its own.",
        "steps": [
          {
            "id": "s1.reading",
            "what": "Add the binding and the raw value it takes, with the matching of choices.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/RawValue.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionBinding.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#610-optionbindingkt"
          },
          {
            "id": "s2.values",
            "what": "Add the ways of reading whole numbers, numbers, and yes or no.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionValues.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#68-optionvalueskt"
          },
          {
            "id": "s3.values",
            "what": "Add the ways of reading ids, channels, mentionables and files.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionValues.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#68-optionvalueskt"
          },
          {
            "id": "tests",
            "what": "Test each way of reading, typed and sent, in the stage that adds it.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionTextsDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionNumbersDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionIdsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#84-deterministic-set"
          }
        ],
        "tests": [
          "component — `OptionBindingTest` (new, 10 cases, shared): what stands in for nothing, a value of another kind, and keys of an unknown value type bound from a list",
          "deterministic — `OptionNumbersDeterministicTest` (new, 12 cases): which numbers are read, which are outside their bounds and which are no number",
          "deterministic — `OptionTextsDeterministicTest` and `OptionIdsDeterministicTest` (new, shared): texts, choices, yes or no, ids and mentions"
        ],
        "risks": [
          "That Discord sends a picked choice's text exactly as it was registered is an assumption until the first choice is picked there",
          "A choice whose value has no useful `equals` is matched by its text or its name only",
          "A typed `-0` is read as `-0.0`, which is no match for a choice of 0.0"
        ],
        "source": "plan.md §3, §5.8, §6.8 to §6.10, §8.4, §9",
        "link": "plan.md#58-binding-one-value"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "One internal function, `bind`, was built. It reads a typed value, a sent one or nothing, and returns a `Result`.",
            "state": "as-planned"
          },
          {
            "text": "Typed whole numbers, yes or no, and ids go through the codecs of `TextCodecs`, and no file of theirs changed.",
            "state": "as-planned"
          },
          {
            "text": "The grammar of a typed decimal number was written beside the number option's way of reading, and is private to it.",
            "state": "as-planned"
          },
          {
            "text": "A choice is looked for by the exact text Discord sends, then by its name in any ASCII case, then by that text in any ASCII case, then by its value.",
            "state": "as-planned"
          },
          {
            "text": "Where a person or a role can be given, only a mention is read, and a bare id is refused.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "argument-error",
      "group": "Code",
      "name": "`ArgumentError`",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.option`",
      "gap": {
        "kind": "missing",
        "summary": "No failure says what is wrong with an argument. `ValueFormatException` says what was expected of a text, and cannot tell a missing argument from one too many or from a value outside the choices. In the old commands an absent option is a `null` for each handler to deal with.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt:17` — core's one failure for text, with a phrase for what was expected",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:365` — a missing option is `null`, and the read throws where no slash call came before it"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#faults"
      },
      "options": [
        {
          "id": "sealed-argument-error",
          "name": "A sealed set of stackless failures: missing, unparseable with what was expected, out of range, not among the choices, too many, an unclosed quote, and an unknown subcommand with candidates",
          "verdict": "accepted",
          "why": "The units that build on it get every kind from the start. None carries what was typed.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-options",
          "signature": "public sealed class ArgumentError(message: String) : BotToolsException(message)"
        },
        {
          "id": "own-result-type",
          "name": "A result type of the library's own, such as an `Either`, that names its error",
          "verdict": "declined",
          "why": "Expected failures travel in Kotlin's `Result`, by the organization's rule.",
          "source": "../../research/idiomatic-kotlin-api-shape.md §6",
          "link": "../../research/idiomatic-kotlin-api-shape.md#6-recommendation-for-this-repo"
        },
        {
          "id": "range-in-the-phrase-alone",
          "name": "An unreadable number's range in the English phrase alone",
          "verdict": "declined",
          "why": "A text in another language could not name the range.",
          "link": "plan.md#59-the-failures-of-an-argument",
          "source": "plan.md §5.9"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`ArgumentError` is sealed and has all seven kinds from the start.",
            "ref": "plan.md#59-the-failures-of-an-argument",
            "excerpt": {
              "ref": "plan.md#59-the-failures-of-an-argument",
              "heading": "5.9 The failures of an argument",
              "paragraph": "`ArgumentError` extends `BotToolsException` and is sealed. Every instance is stackless, new and without a cause, and none holds what was typed. The lists cannot be changed and are copies.",
              "hash": "62d21f43d78b"
            }
          },
          {
            "text": "The option's key, the bounds as numbers and the names of the choices are properties of a failure.",
            "ref": "plan.md#59-the-failures-of-an-argument",
            "excerpt": {
              "ref": "plan.md#59-the-failures-of-an-argument",
              "heading": "5.9 The failures of an argument",
              "paragraph": "`ArgumentError` extends `BotToolsException` and is sealed. Every instance is stackless, new and without a cause, and none holds what was typed. The lists cannot be changed and are copies.",
              "hash": "62d21f43d78b"
            }
          },
          {
            "text": "The message is English and meant for a log.",
            "ref": "plan.md#no-texts-for-people",
            "excerpt": {
              "ref": "plan.md#no-texts-for-people",
              "heading": "No texts for people",
              "paragraph": "The messages here are English and meant for a log. `CommandMessages`, which words a failure for a person, is #119's.",
              "hash": "28627f9eebdb"
            }
          },
          {
            "text": "No failure holds what was typed.",
            "ref": "plan.md#59-the-failures-of-an-argument",
            "excerpt": {
              "ref": "plan.md#59-the-failures-of-an-argument",
              "heading": "5.9 The failures of an argument",
              "paragraph": "`ArgumentError` extends `BotToolsException` and is sealed. Every instance is stackless, new and without a cause, and none holds what was typed. The lists cannot be changed and are copies.",
              "hash": "62d21f43d78b"
            }
          }
        ],
        "defense": "A caller that answers a person needs the parts of a failure and not its English sentence, so each part is a property. Having all seven kinds now lets the parts built on the options handle every one of them from the start. A failure can reach a log, which is why nothing typed is in it.",
        "steps": [
          {
            "id": "s1.failures",
            "what": "Add `ArgumentError` and its seven kinds.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/ArgumentError.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-argumenterrorkt"
          },
          {
            "id": "s1.tests",
            "what": "Test what each kind holds, and that it is stackless, new and without a cause.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ArgumentErrorTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-component-set"
          },
          {
            "id": "s4.texts",
            "what": "Test the exact message of every failure.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/ArgumentErrorTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#84-deterministic-set"
          },
          {
            "id": "s4.privacy",
            "what": "Test that no failure holds what was typed.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/option/OptionPrivacyNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `ArgumentErrorTest` (new, 5 cases): the properties of each kind, no stack and no cause, and lists that cannot be changed",
          "deterministic — `ArgumentErrorTextsDeterministicTest` (new, 10 cases): the message of every kind",
          "nonfunctional — `OptionPrivacyNonFunctionalTest` (new, 3 cases, shared): no failure of a typed argument holds the typed text"
        ],
        "risks": [
          "What a parser expected and the kinds of channel stay English in a translation",
          "Nothing here makes `TooMany`, `UnclosedQuote` or `UnknownSubcommand`: they come with typed commands (#116, #117)"
        ],
        "source": "plan.md §5.9, §6.5, §8.3, §8.6, §9",
        "link": "plan.md#59-the-failures-of-an-argument"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`ArgumentError` was built sealed, with its seven kinds: `Missing`, `Unparseable`, `OutOfRange`, `NotAChoice`, `TooMany`, `UnclosedQuote` and `UnknownSubcommand`.",
            "state": "as-planned"
          },
          {
            "text": "The option's key, the bounds as numbers and the names of the choices are properties of the failures they belong to.",
            "state": "as-planned"
          },
          {
            "text": "Each message is one English text for a log, and a test pins every one word for word.",
            "state": "as-planned"
          },
          {
            "text": "No failure holds what was typed, neither in its message nor in a property, and none has a cause.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "option-tests",
      "group": "Tests",
      "name": "The tests of the options",
      "system": "command-model",
      "where": "`bottools-core` tests: component and deterministic",
      "gap": {
        "kind": "missing",
        "summary": "No test covers an option, since none exists. The binding decides what every command receives in both forms, and a fault in it shows only when a command runs.",
        "evidence": [
          "`../architecture.md:1888` — the tests that belong to this unit",
          "`../research/testing-without-discord.md:181` — binding a raw value is a pure function and needs no test double"
        ],
        "source": "../research/README.md, Testing without Discord",
        "link": "../research/README.md#testing-without-discord"
      },
      "options": [
        {
          "id": "component-and-tables",
          "name": "Component tests of the factories, and deterministic tables of the binding, from the slash form and from typed text",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "reflection-on-constructors",
          "name": "A reflection test that nobody outside can make a key or a failure",
          "verdict": "declined",
          "why": "An `internal` constructor is public in the bytecode. The ABI dump, which lists none, is what pins it.",
          "link": "plan.md#83-component-set",
          "source": "plan.md §8.3"
        },
        {
          "id": "dependent-suites",
          "name": "The suites of the modules that depend on core",
          "verdict": "declined",
          "why": "No existing main source changes and nothing outside the package names it, so none of them exercises the change.",
          "link": "plan.md#88-what-to-run-r-1025",
          "source": "plan.md §8.8"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The change adds 87 cases in 13 classes across five sets.",
            "ref": "plan.md#87-sets-this-change-does-not-use-and-the-count",
            "excerpt": {
              "ref": "plan.md#87-sets-this-change-does-not-use-and-the-count",
              "heading": "8.7 Sets this change does not use, and the count",
              "paragraph": "End-to-end: no application journey exists or changes; nothing takes an option. · User acceptance: nothing here is seen by a person until a command uses it.",
              "hash": "fc0c29019780"
            }
          },
          {
            "text": "No test uses a mock.",
            "ref": "plan.md#8-the-tests",
            "excerpt": {
              "ref": "plan.md#8-the-tests",
              "heading": "8. The tests",
              "paragraph": "Tests are under `com.spartanlabs.testing.<set>.bottools.command.option`. · Shared support is under `com.spartanlabs.testing.support.bottools.command.option`. · JUnit 5 through `kotlin.test`. No test uses a mock: everything here is pure, and a parser or a file that a test needs is made by hand. · Each class has a KDoc of the repository's form, \"Component tests - …\"; inside it, line comments only. · Imports follow the repository's region layout. · The `test` compilation sees the `internal` declarations of `main`, so the tests use `bind`, `RawValue` and `spec`. · An empty range in a test is …",
              "hash": "34fa6d25d302"
            }
          },
          {
            "text": "A test of its own checks that no failure holds what was typed.",
            "ref": "plan.md#86-nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#86-nonfunctional-set",
              "heading": "8.6 Nonfunctional set",
              "paragraph": "`nonfunctional/bottools/command/option/OptionPrivacyNonFunctionalTest.kt` (3 cases, s4). KDoc: \"Non-functional tests · the privacy of the command options: no failure holds what a person typed, and no key prints its default.\"",
              "hash": "e34d48b451c9"
            }
          },
          {
            "text": "Only the suites of `bottools-core` run, because nothing outside the new package uses it.",
            "ref": "plan.md#88-what-to-run-r-1025",
            "excerpt": {
              "ref": "plan.md#88-what-to-run-r-1025",
              "heading": "8.8 What to run (R-1025)",
              "paragraph": "Only what exercises the change.",
              "hash": "96e58dd8172d"
            }
          }
        ],
        "defense": "Everything here is a pure function of its arguments, so tables of typed and sent values cover both forms without a stand-in for Discord. The integration cases hold the options to the JDA on the classpath, where the bounds and the kinds come from. Nothing outside the package uses it, so no other suite can show a fault in it.",
        "steps": [
          {
            "id": "s1.tests",
            "what": "Add the shared support, which binds a typed value, a sent one or nothing for one fixed person.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/option/BoundOptions.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-shared-support"
          },
          {
            "id": "s1-s4.tests",
            "what": "Add the 13 classes, each in the stage that adds what it tests.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/option/",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/option/",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/option/"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#8-the-tests"
          },
          {
            "id": "s6.sets",
            "what": "Run each set's task, and see that each new class has a result under its own set.",
            "files": [],
            "check": "`./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest :bottools-core:nonfunctionalTest`",
            "link": "plan.md#88-what-to-run-r-1025"
          }
        ],
        "tests": [
          "gating — 3 cases in one class",
          "component — 35 cases in six classes",
          "deterministic — 42 cases in four classes",
          "integration — 4 cases in one class",
          "nonfunctional — 3 cases in one class"
        ],
        "risks": [
          "No test shows that a wrong call does not compile, such as a default of another type: the types forbid each",
          "How the API reference and the README read is not tested"
        ],
        "source": "plan.md §8",
        "link": "plan.md#8-the-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "91 cases were added in 13 classes across five sets: 5 gating, 35 component, 44 deterministic, 4 integration and 3 nonfunctional. The four beyond the plan answer Quality Review 1.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The code of the main files, the ABI dump, the README, the changelog and the contributing guide are as the plan states them. The KDoc says more; two main files and the tests' support file hold more comments than the listings; the tests hold four cases more than plan §8 lists; one case leaves out a kind of failure; ten cases have other names; and the commit has another subject.",
              "hash": "52ecd816588a"
            }
          },
          {
            "text": "No test uses a mock.",
            "state": "as-planned"
          },
          {
            "text": "`OptionPrivacyNonFunctionalTest` checks with three cases that no failure holds what was typed and that no key prints its default.",
            "state": "as-planned"
          },
          {
            "text": "Only the suites of `bottools-core` ran. They pass with 867 tests in 121 classes.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The gating class has 5 cases, not 3: one shows what stands in when nothing is given, the other that an option with choices takes a choice by its name and refuses another text.",
            "why": "Every way a value is decided then has a case in the quick smoke check.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "`OptionTextsDeterministicTest` has 13 cases, not 11: a choice's name is matched in any case of its ASCII letters alone, and a choice of `0.0` is found by `0` and not by `-0`.",
            "why": "Both are stated behaviour that no planned case shows.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "Two cases assert more: two roles of different ids are not equal, and the copy of the choices is shown for each of the five factories that take choices, not for `stringOption` alone.",
            "why": "The planned cases left these without a test.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "The ten cases of the messages, in `ArgumentErrorTextsDeterministicTest`, have names other than the plan's. What they assert is as planned.",
            "why": "Each name now states the behaviour it checks.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#deviations"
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
        "summary": "The README's account of what `bottools-core` holds today names no command option, and neither does the changelog. Every unit updates both for what it adds.",
        "evidence": [
          "`README.md:20` — what `bottools-core` holds today",
          "`CHANGELOG.md:9` — the unreleased changes",
          "`../architecture.md:1883` — every unit updates both files"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "readme-changelog-updated",
          "name": "`README.md` and `CHANGELOG.md` updated for the options, their binding and `ArgumentError`",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "logging-events-row",
          "name": "A row in `docs/logging-events.md`",
          "verdict": "declined",
          "why": "Nothing here logs, and no event name is added.",
          "link": "plan.md#513-logging",
          "source": "plan.md §5.13"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`README.md` describes the options in its paragraph on what `bottools-core` holds.",
            "ref": "plan.md#611-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#611-readme-changelog-and-contributing",
              "heading": "6.11 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows. `website/index.html` and `docs/logging-events.md` need no change.",
              "hash": "74ffcd851997"
            }
          },
          {
            "text": "`CHANGELOG.md` gains one entry under Unreleased.",
            "ref": "plan.md#611-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#611-readme-changelog-and-contributing",
              "heading": "6.11 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows. `website/index.html` and `docs/logging-events.md` need no change.",
              "hash": "74ffcd851997"
            }
          },
          {
            "text": "`CONTRIBUTING.md` names the option keys and the failures of an argument in the module's row.",
            "ref": "plan.md#611-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#611-readme-changelog-and-contributing",
              "heading": "6.11 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows. `website/index.html` and `docs/logging-events.md` need no change.",
              "hash": "74ffcd851997"
            }
          },
          {
            "text": "The API reference gains a page for the package, with KDoc on every public declaration.",
            "ref": "plan.md#7-documentation-impact",
            "excerpt": {
              "ref": "plan.md#7-documentation-impact",
              "heading": "7. Documentation impact",
              "paragraph": "Level 1. KDoc on every public and internal top-level type, function and property; `//region` import groups; the line comments and `//language=RegExp` hints of the listings. KDoc says what a declaration guarantees in this release and never how, and it never names an issue, a unit, a later part or something that does not exist. The private declarations need none. `reportUndocumented` fails the build on an undocumented public declaration, `equals`, `hashCode` and `toString` included. Every KDoc carries `@param` for each parameter and `@return` for each result; nothing declared here throws, so …",
              "hash": "c3f273eaa8eb"
            }
          }
        ],
        "defense": "What `bottools-core` holds grows by a package, and these three files say what it holds. They name the options as the first part of the command model and say that nothing takes them yet, so no reader looks for a command to run.",
        "steps": [
          {
            "id": "s5.documents",
            "what": "Bring the three documents to the text the plan gives.",
            "files": [
              "README.md",
              "CHANGELOG.md",
              "CONTRIBUTING.md"
            ],
            "check": "read against the plan's text",
            "link": "plan.md#611-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [
          "The later units change the same three files, so each lands on top of the one before it"
        ],
        "source": "plan.md §6.11, §7",
        "link": "plan.md#611-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`README.md` describes the options in its paragraph on what `bottools-core` holds, and says that nothing takes them yet.",
            "state": "as-planned"
          },
          {
            "text": "`CHANGELOG.md` gained one entry under Unreleased, in Added.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md` names the typed keys of a command's options and the failures of an argument in the row of `bottools-core`.",
            "state": "as-planned"
          },
          {
            "text": "The API reference holds the new package, and every public declaration has its KDoc.",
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
        "summary": "The ABI dump names no `command` package, and every public declaration this unit adds must reach it. Units that touch the dump land one after the other, the later one renewing it.",
        "evidence": [
          "`../architecture.md:156` — the dump names no `command` package",
          "`../architecture.md:1913` — two units that touch the dump land one after the other",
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
        },
        {
          "id": "spec-in-the-sealed-base",
          "name": "`spec` as a constructor parameter of the sealed base",
          "verdict": "declined",
          "why": "A sealed class's synthetic constructor is recorded in the dump with its parameter types, which would put the internal `OptionSpec` in the public surface.",
          "link": "plan.md#53-the-keys",
          "source": "plan.md §5.3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The ABI dump of `bottools-core` grows from 766 to 886 lines, and no line changes.",
            "ref": "plan.md#612-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#612-the-abi-dump-and-the-version",
              "heading": "6.12 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 766 to 886 lines: one block of 120 lines before `config/BotConfig`, as lines 7 to 126, and no line changes. It is 850 lines after s1 (84 added), 857 after s2 (7) and 886 after s3 (29).",
              "hash": "ab92ea125450"
            }
          },
          {
            "text": "Everything public here is Stable Core.",
            "ref": "plan.md#511-tiers-and-linkage",
            "excerpt": {
              "ref": "plan.md#511-tiers-and-linkage",
              "heading": "5.11 Tiers and linkage",
              "paragraph": "Everything public here is Stable Core and carries no marker. Nothing is a Supported Extension. · The keys, `Choice` and the failures are final or sealed: an application's own type comes in through `TextParser`, which is a Supported Extension already. · `ArgumentError` is complete and exhaustive. A `when` over it needs no `else`. · `OptionKind` is not promised to stay complete: a later release can add a constant when Discord adds a type of option. · A later parameter of a factory is added as a last, defaulted one, which keeps every call in source compiling. Before the first release it needs …",
              "hash": "c29fa1af6356"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#612-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#612-the-abi-dump-and-the-version",
              "heading": "6.12 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 766 to 886 lines: one block of 120 lines before `config/BotConfig`, as lines 7 to 126, and no line changes. It is 850 lines after s1 (84 added), 857 after s2 (7) and 886 after s3 (29).",
              "hash": "ab92ea125450"
            }
          }
        ],
        "defense": "A dump that only gains lines shows that no caller of `bottools-core` is affected. Nothing is published, so the version has no reason to move. The keys, the choices and the failures are final or sealed, and an application's own type comes in through `TextParser`, which is open already.",
        "steps": [
          {
            "id": "s1-s3.dump",
            "what": "Regenerate and review the dump at the end of each stage that adds a public declaration: 850 lines, then 857, then 886.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `./gradlew :bottools-core:check`",
            "link": "plan.md#612-the-abi-dump-and-the-version"
          },
          {
            "id": "s6.reference",
            "what": "Check that the umbrella's jars and the aggregated API reference take in the new package.",
            "files": [],
            "check": "`./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate`",
            "link": "plan.md#88-what-to-run-r-1025"
          }
        ],
        "tests": [
          "component — `OptionsSurfaceTest` (new, shared): the public functions by name and parameter types"
        ],
        "risks": [
          "The names are fixed for good at the first release",
          "A parameter added to a factory after a release carries `@IntroducedAt`, so that a compiled caller still links"
        ],
        "source": "plan.md §5.11, §6.12, §9",
        "link": "plan.md#612-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The ABI dump of `bottools-core` grew from 766 lines to 886: 120 added, and none changed or removed.",
            "state": "as-planned"
          },
          {
            "text": "Everything public in the package is Stable Core: nothing in it carries an experimental marker.",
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
      "id": "what-uses-the-options",
      "group": "Left for later",
      "name": "What declares, reads and fills the options",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command`",
      "gap": {
        "kind": "missing",
        "summary": "An option alone runs nothing. No context holds an invocation's values, nothing splits typed text into arguments, no pass refuses a name or a list of choices that Discord would refuse, and no option offers suggestions.",
        "evidence": [
          "`../architecture.md:559` — what the options must not own",
          "`../architecture.md:592` — a faulty definition is a violation at the freeze, not of a factory",
          "`../architecture.md:1924` — the units that rely on an option"
        ],
        "source": "../architecture.md §7.1",
        "link": "../architecture.md#71-options"
      },
      "options": [
        {
          "id": "with-later-units",
          "name": "Left to the units that build on this one: the context that reads the values and the freeze (#111), Discord's rules (#113), the typed parser (#117) and suggestions (#126)",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "suggestion-source-now",
          "name": "A source of suggestions on a factory now",
          "verdict": "declined",
          "why": "It can come later as a last, defaulted parameter, which keeps every call in source compiling.",
          "link": "plan.md#511-tiers-and-linkage",
          "source": "plan.md §5.11"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Nothing takes an option in this change, because each part that uses one is a change of its own: an invocation's values (#111), registration (#113), the typed form (#117) and suggestions (#126).",
            "ref": "plan.md#the-parts-that-use-the-options",
            "excerpt": {
              "ref": "plan.md#the-parts-that-use-the-options",
              "heading": "The parts that use the options",
              "paragraph": "Nothing takes an option yet, and this change adds nothing of the following:",
              "hash": "74239d318cf6"
            }
          }
        ],
        "defense": "An option is a declaration and a pure reading, and it needs none of the parts that use it. Each of those has rules of its own and comes with its own tests. What this change fixes for them is the key, the one reading and the kinds of failure.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until #111 and #113 land, nothing reports an empty range, two choices of one name or a greedy option that is not the last"
        ],
        "source": "plan.md §4, §11",
        "link": "plan.md#the-parts-that-use-the-options"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Nothing that takes an option was added: no code outside `command.option` uses the package. An invocation's values stay with #111, registration with #113, the typed form with #117 and suggestions with #126.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "c615fa6a939a"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.command.option`, at Stable Core: two kinds of typed option key, the factories that make them, the choices, a person or a role as one type, and the sealed `ArgumentError`. The ABI dump gains 120 lines and none of its earlier lines changes. Nothing takes an option until the later units of the command model land. No other module, build file or dependency changes, nothing is published and the version stays `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the options reach consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "Its public API gains one package, and its ABI dump grows from 766 to 886 lines. It is the first part of the library's surface that shows JDA's types: `ChannelType` and `Message.Attachment`. JDA is an `api` dependency of the module already, so no consumer's classpath changes.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "The umbrella's sources and javadoc jars gain the new files and declarations, and the aggregated API reference gains the package's page with the next deployment of the site.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The CI workflows",
        "kind": "system",
        "effect": "additive",
        "system": null,
        "summary": "The jobs are the same. The build job runs the 91 new cases, none of them heavy, and the dump check; the Dokka job renders the page of the new package.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The later units of the command model (#111 to #130)",
        "kind": "system",
        "effect": "additive",
        "system": "command-model",
        "summary": "`command-definition` (#111), which this unit alone blocks, stops waiting. The builder and the command classes take an option, the parsers and the adapters hand a value to the binding, and the verbs of a setting declare options of their own. #114, #115, #118 and #129 take nothing from it.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The plugins and MagicBot",
        "kind": "consumer",
        "effect": "additive",
        "system": null,
        "summary": "They declare the options of their commands with the factories. A type of their own, such as an emoji of the reaction roles (#11), is a `textOption` with a parser of theirs.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The phase's documents, the parent design and #64's consequences",
        "kind": "repository",
        "effect": "additive",
        "system": "command-model",
        "summary": "The phase design and the parent design each carry a dated note on where JDA is visible, which adds the kinds of channel an option takes. The phase's consequences count those kinds as the fifth place where a consumer meets JDA's types, and #64's carry a dated note that `mapFailure` has its second call site.",
        "link": "consequences.md#23-documents-and-boards"
      }
    ],
    "adaptation": [
      {
        "who": "The definitions and the registration (#111, #113)",
        "need": "required",
        "system": "command-model",
        "summary": "Report what a definition gets wrong, since a factory reports nothing: #111 what the command model's own rules forbid, and #113 what Discord's do.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The typed form (#116, #117)",
        "need": "required",
        "system": "command-model",
        "summary": "Make the three failures that nothing here makes: `TooMany` and `UnclosedQuote` in #117, and the names in an `UnknownSubcommand` in #116. #117 also looks up a channel typed as a bare id and hands its kind to the binding, which cannot tell it from the id.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The words of a failure (#119)",
        "need": "required",
        "system": "command-model",
        "summary": "Word each failure for a person from its properties. What a parser expected and the kinds of channel come as English text; the kinds can become a property of `Unparseable` if a translation needs them.",
        "link": "consequences.md#5-known-gaps"
      },
      {
        "who": "The units that touch the ABI dump",
        "need": "required",
        "system": "command-model",
        "summary": "Land one after the other. This one lands first, and each later one regenerates the dump on top of it; the same order holds for the README, the changelog and the contributing guide.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "An application with a type of its own",
        "need": "optional",
        "system": "command-model",
        "summary": "Write a `TextParser` for it and give it to `textOption`. The parser is pure, never throws and never repeats its input in what it expected.",
        "link": "plan.md#55-text-read-by-a-parser"
      },
      {
        "who": "Consumers of `bottools-core`",
        "need": "none",
        "system": "command-model",
        "summary": "Nothing to change: the additions are new API, with no new dependency and no opt-in.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`OptionKey`, `Option`, `OptionalOption`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The typed key of one option: its name, its description and its kind. The value of an `Option` is always there and that of an `OptionalOption` may be absent; `optional()`, `default(value)` and, for a person, `orInvoker()` say which.",
        "link": "plan.md#53-the-keys"
      },
      {
        "surface": "The ten named factories, from `stringOption` to `attachmentOption`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "Eleven functions, `integerOption` with two overloads. Bounds, choices, kinds of channel and the greedy last text are their parameters, and a later parameter is added as a last, defaulted one.",
        "link": "plan.md#54-the-factories"
      },
      {
        "surface": "`OptionKind`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "What an option's values are, in nine constants. A later release can add one when Discord adds a type of option, so a `when` over it keeps an `else`.",
        "link": "plan.md#511-tiers-and-linkage"
      },
      {
        "surface": "`Choice`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "One of the values an option is limited to: the name a person sees and may type, and the value the command gets.",
        "link": "plan.md#56-refinements"
      },
      {
        "surface": "`MentionableId`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "Who a mention names: a `User` with a `UserId`, or a `Role` with a `RoleId`.",
        "link": "plan.md#57-ids-as-values"
      },
      {
        "surface": "`ArgumentError`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "What is wrong with an argument, in seven kinds that stay complete, so a `when` over it needs no `else`. Each gives its parts as properties, and none holds what was typed.",
        "link": "plan.md#59-the-failures-of-an-argument"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "downstream.2",
        "what": "The build job runs 91 new cases, not 87.",
        "why": "Four cases were added to close gaps that Quality Review 1 found in the tests.",
        "when": "at the Correction, answering Quality Review 1",
        "ref": "final-implementation.md#deviations"
      },
      {
        "entry": "downstream.5",
        "system": "command-model",
        "what": "The phase's consequences count the kinds of channel among the places where a consumer meets JDA's types, and #64's consequences carry a dated note on `mapFailure`.",
        "why": "The plan named dated notes in the two designs alone. The phase's consequences still counted four such places, and #64 had left `mapFailure` to wait for the second call site, which this change brings.",
        "when": "#110 landing",
        "ref": "consequences.md#23-documents-and-boards"
      }
    ],
    "dump": {
      "computed": {
        "base": "f60d01d",
        "merge": "49de9f3",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 766,
            "classes": 85,
            "members": 511
          },
          "after": {
            "lines": 886,
            "classes": 103,
            "members": 577
          },
          "classes": {
            "added": [
              "ArgumentError",
              "ArgumentError$Missing",
              "ArgumentError$NotAChoice",
              "ArgumentError$OutOfRange",
              "ArgumentError$TooMany",
              "ArgumentError$UnclosedQuote",
              "ArgumentError$UnknownSubcommand",
              "ArgumentError$Unparseable",
              "Choice",
              "MentionableId",
              "MentionableId$Role",
              "MentionableId$User",
              "Option",
              "OptionFactoriesKt",
              "OptionKey",
              "OptionKeyKt",
              "OptionKind",
              "OptionalOption"
            ],
            "removed": []
          },
          "members": {
            "added": 66,
            "removed": []
          },
          "addedKinds": {
            "abstract": 2,
            "nested": 9,
            "final": 6,
            "interface": 1
          },
          "seams": [
            {
              "name": "ArgumentError",
              "kind": "abstract",
              "members": 1,
              "implementations": [
                {
                  "name": "ArgumentError.Missing",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "ArgumentError.NotAChoice",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "ArgumentError.OutOfRange",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "ArgumentError.TooMany",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "ArgumentError.UnclosedQuote",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "ArgumentError.UnknownSubcommand",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "ArgumentError.Unparseable",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "MentionableId",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "MentionableId.Role",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "MentionableId.User",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "OptionKey",
              "kind": "abstract",
              "members": 3,
              "implementations": [
                {
                  "name": "Option",
                  "nested": false,
                  "isNew": true
                },
                {
                  "name": "OptionalOption",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": [
                "ArgumentError.Missing.getOption",
                "ArgumentError.NotAChoice.getOption",
                "ArgumentError.OutOfRange.getOption",
                "ArgumentError.Unparseable.getOption"
              ]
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
    "updated": "2026-12-29T03:27:34Z",
    "added": [
      {
        "class": "OptionKeyTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt",
        "tests": 10,
        "stage": "s3",
        "rows": [
          "option-key",
          "refinements",
          "option-factories",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "OptionBindingTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt",
        "tests": 10,
        "stage": "s3",
        "rows": [
          "binding",
          "text-option",
          "option-factories",
          "refinements",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "ArgumentErrorTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ArgumentErrorTest.kt",
        "tests": 5,
        "stage": "s1",
        "rows": [
          "argument-error",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "ChoiceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt",
        "tests": 3,
        "stage": "s1",
        "rows": [
          "refinements",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "OptionTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionTextsDeterministicTest.kt",
        "tests": 13,
        "stage": "s2",
        "rows": [
          "binding",
          "refinements",
          "text-option",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "OptionNumbersDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionNumbersDeterministicTest.kt",
        "tests": 12,
        "stage": "s2",
        "rows": [
          "binding",
          "refinements",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "OptionIdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionIdsDeterministicTest.kt",
        "tests": 9,
        "stage": "s3",
        "rows": [
          "ids-as-values",
          "binding",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "MentionableIdTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/MentionableIdTest.kt",
        "tests": 3,
        "stage": "s3",
        "rows": [
          "ids-as-values",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "OptionsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/option/OptionsJdaIntegrationTest.kt",
        "tests": 4,
        "stage": "s3",
        "rows": [
          "option-key",
          "option-factories",
          "ids-as-values",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "OptionsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/option/OptionsGatingTest.kt",
        "tests": 5,
        "stage": "s4",
        "rows": [
          "option-factories",
          "text-option",
          "ids-as-values",
          "binding",
          "argument-error",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "OptionsSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionsSurfaceTest.kt",
        "tests": 4,
        "stage": "s4",
        "rows": [
          "option-factories",
          "option-key",
          "refinements",
          "abi-dump-and-version",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "ArgumentErrorTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/ArgumentErrorTextsDeterministicTest.kt",
        "tests": 10,
        "stage": "s4",
        "rows": [
          "argument-error",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      },
      {
        "class": "OptionPrivacyNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/option/OptionPrivacyNonFunctionalTest.kt",
        "tests": 3,
        "stage": "s4",
        "rows": [
          "argument-error",
          "option-key",
          "text-option",
          "binding",
          "option-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T03:27:34Z"
        }
      }
    ],
    "amended": [],
    "relevant": []
  },
  "roadmap": {
    "issue": 5,
    "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
    "asOf": "2026-12-28",
    "items": [
      {
        "issue": 110,
        "title": "Phase 3 · 1 — Command options: typed keys, their factories and the binding of one value",
        "state": "OPEN"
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
      "issue": 111,
      "note": "the values of an invocation, reading them from a context, and reporting a fault against the command model's own rules"
    },
    {
      "issue": 113,
      "note": "registering options at Discord, and reporting a fault against Discord's rules"
    },
    {
      "issue": 117,
      "note": "splitting typed text, looking up a bare id at Discord, and the attachments of a message"
    },
    {
      "issue": 126,
      "note": "suggestions, with their source on a factory"
    },
    {
      "issue": 121,
      "note": "making a raw value from what Discord sent"
    },
    {
      "issue": 119,
      "note": "the texts for people; and the kinds of channel as a property of an `Unparseable`, if a translation needs to name them"
    },
    {
      "name": "`mapFailure`",
      "note": "left by #64 to the first unit with a second call site; core has two with this change, and the helper is a change of its own to `com.spartanlabs.bottools.result`, which no issue holds yet"
    },
    {
      "name": "A filter on the type of an attached file",
      "note": "the change that needs it; no issue holds it yet"
    },
    {
      "name": "An option's name and description in several languages",
      "note": "the change that needs them; no issue holds it yet"
    },
    {
      "name": "A public codec for numbers with decimals",
      "note": "the change that needs it; no issue holds it yet"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "A Quality Review was recorded at 2026-12-29 03:19:20 UTC: The time sent was estimated; this is the time the session's record gives. It is recorded at 03:19:57 UTC; the visits it bounds (qa, remediation), the review's time and the tests' results move with it.",
        "when": "2026-12-29",
        "retime": {
          "event": "qa-pass",
          "from": "2026-12-29T03:19:20Z",
          "to": "2026-12-29T03:19:57Z"
        }
      },
      {
        "what": "An implementation stage's report was recorded at 2026-12-29 03:23:30 UTC: The time sent was estimated and lay ahead of the clock; this is the time the session's record gives. It is recorded at 03:21:55 UTC; the tests' results move with it.",
        "when": "2026-12-29",
        "retime": {
          "event": "implementation-stage",
          "from": "2026-12-29T03:23:30Z",
          "to": "2026-12-29T03:21:55Z"
        }
      },
      {
        "what": "A Quality Review was recorded at 2026-12-29 03:23:35 UTC: The time sent was estimated and lay ahead of the clock; this is the time the session's record gives. It is recorded at 03:21:57 UTC; the visits it bounds (qa, remediation) and the review's time move with it.",
        "when": "2026-12-29",
        "retime": {
          "event": "qa-pass",
          "from": "2026-12-29T03:23:35Z",
          "to": "2026-12-29T03:21:57Z"
        }
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "64": "../../4-phase-2-core-foundation/64-failure-foundations/dashboard.html",
    "111": "../111-command-definition/dashboard.html",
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
