/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 113,
  "slug": "113-command-registration",
  "folder": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration",
  "kind": "issue",
  "title": "Registration",
  "issueTitle": "Phase 3 · 4 — Registration: Discord's rules as violations, and the projection to JDA's command data",
  "function": "A command tree that Discord would refuse can be built today, and nothing turns a tree into what JDA registers. The freeze applies the command model's own rules alone, so a name, a text or a count outside Discord's limits passes it. The old library builds JDA's command data inside each command, where JDA throws at the first fault it meets. This run adds Discord's rules to the one pass of the freeze, each broken rule a violation beside the model's, and an internal pure projection from the finished tree to JDA's `CommandData`, with the default permission, the contexts and the installation type of each top-level command. The result is compared with hand-reviewed JSON, and between the two styles of definition. Unit 4 of #5, the command model, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-31T00:13:28Z",
  "parent": {
    "issue": 5,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-113-command-registration",
  "baseline": {
    "ref": "main",
    "sha": "0771ed0244acd3431dbe8b65117406d5e6e0f8e7",
    "date": "2026-12-30"
  },
  "asBuilt": {
    "sha": "f6d7f94ebf20c86d4dcfcc38ccfb242213492b72",
    "merge": "f6d7f94ebf20c86d4dcfcc38ccfb242213492b72",
    "pr": 142,
    "date": "2026-12-31",
    "at": "2026-12-31T05:42:35Z",
    "footprint": {
      "computed": {
        "base": "0771ed0",
        "merge": "f6d7f94",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 101,
        "add": 30676,
        "del": 5063,
        "byKind": {
          "code": {
            "files": 13,
            "add": 446,
            "del": 17
          },
          "tests": {
            "files": 18,
            "add": 1256,
            "del": 31
          },
          "documents": {
            "files": 46,
            "add": 2829,
            "del": 6
          },
          "boards": {
            "files": 24,
            "add": 26145,
            "del": 5009
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 67,
          "add": 28954,
          "del": 5009,
          "kinds": {
            "documents": 2809,
            "boards": 31154
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 58,
              "add": 28202,
              "del": 4505,
              "kinds": {
                "documents": 2809,
                "boards": 29898
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 55,
                  "add": 27623,
                  "del": 4367,
                  "kinds": {
                    "documents": 2809,
                    "boards": 29181
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/",
                      "files": 52,
                      "add": 27131,
                      "del": 4327,
                      "kinds": {
                        "documents": 2809,
                        "boards": 28649
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 9,
              "add": 752,
              "del": 504,
              "kinds": {
                "boards": 1256
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/command-model/",
                  "files": 4,
                  "add": 668,
                  "del": 432,
                  "kinds": {
                    "boards": 1100
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 31,
          "add": 1702,
          "del": 48,
          "kinds": {
            "code": 463,
            "tests": 1287
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 31,
              "add": 1702,
              "del": 48,
              "kinds": {
                "code": 463,
                "tests": 1287
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 18,
                  "add": 1256,
                  "del": 31,
                  "kinds": {
                    "tests": 1287
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 15,
                      "add": 1063,
                      "del": 31,
                      "kinds": {
                        "tests": 1094
                      },
                      "system": null
                    },
                    {
                      "path": "bottools-core/src/test/resources/",
                      "files": 3,
                      "add": 193,
                      "del": 0,
                      "kinds": {
                        "tests": 193
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 13,
                  "add": 446,
                  "del": 17,
                  "kinds": {
                    "code": 463
                  },
                  "system": "command-model",
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 13,
                      "add": 446,
                      "del": 17,
                      "kinds": {
                        "code": 463
                      },
                      "system": "command-model"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/dashboard.html",
          "add": 9094,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/plan.js",
          "add": 3297,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/plan.json",
          "add": 3294,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/dashboard.html",
          "add": 1454,
          "del": 1117,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/plan.js",
          "add": 1352,
          "del": 1083,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/plan.json",
          "add": 1352,
          "del": 1083,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/dashboard.html",
          "add": 1493,
          "del": 348,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/plan.js",
          "add": 1493,
          "del": 348,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/112-command-classes/plan.json",
          "add": 1493,
          "del": 348,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/plan.md",
          "add": 1242,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/index.html",
          "add": 334,
          "del": 216,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/command-model/content.json",
          "add": 308,
          "del": 200,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 228,
          "del": 32,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 193,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 193,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 193,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/consequences.md",
          "add": 220,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/final-implementation.md",
          "add": 198,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordOptionRulesTest.kt",
          "add": 182,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt",
          "add": 159,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt",
          "add": 157,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordRulesTest.kt",
          "add": 156,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt",
          "add": 136,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 132,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 132,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt",
          "add": 133,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordOptionRules.kt",
          "add": 119,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/test/resources/registration/options.json",
          "add": 117,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt",
          "add": 94,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 42,
          "del": 36,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordRules.kt",
          "add": 71,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/registration/RegistrationGatingTest.kt",
          "add": 66,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/README.md",
          "add": 62,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordTexts.kt",
          "add": 61,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "command-model"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 26,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt",
          "add": 34,
          "del": 11,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/resources/registration/access.json",
          "add": 38,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/resources/registration/groups.json",
          "add": 38,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/src/stage-2/2-DiscordOptionRules.md",
          "add": 35,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/src/stage-3/3-CommandProjection.md",
          "add": 35,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/src/stage-1/1-Choice.md",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/src/stage-2/2-CommandTreeBuilder.md",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/src/stage-2/2-DiscordRules.md",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/src/stage-2/2-DiscordTexts.md",
          "add": 33,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/src/stage-1/1-CommandNode.md",
          "add": 32,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/test/stage-2/2-DiscordRulesTest.md",
          "add": 32,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/test/stage-2/2-DiscordTextsDeterministicTest.md",
          "add": 32,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/test/stage-3/3-DiscordRulesJdaIntegrationTest.md",
          "add": 32,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/test/stage-3/3-RegistrationJsonDeterministicTest.md",
          "add": 32,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/113-command-registration/bluf-files/test/stage-4/4-DefinitionStylesTest.md",
          "add": 32,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 51,
        "add": 896,
        "del": 75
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
    "since": "2026-12-31T05:46:40Z",
    "updated": "2026-12-31T05:46:40Z",
    "detail": "Landed in PR #142.",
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
        "text": "Should the check of a command tree refuse a description or a choice name that is only whitespace, and a choice name with leading or trailing spaces?",
        "options": [
          "Refuse blank descriptions, blank choice names and padded choice names",
          "Refuse blank texts only",
          "Apply the length limits only, as JDA does"
        ],
        "answer": "A description and a choice name are trimmed first, and the length limits apply to the trimmed text.",
        "asked": "2026-12-31T00:15:36Z",
        "answered": "2026-12-31T01:57:55Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "Texts without the spaces around them",
        "state": "done",
        "rows": [
          "command-rules",
          "option-rules"
        ],
        "brief": "A description and the name of a choice are kept without the spaces around them, so the tree, the registration and a typed word agree",
        "kind": "work",
        "steps": [
          {
            "id": "choice",
            "name": "the name of a choice",
            "state": "done",
            "finished": "2026-12-31T03:52:57Z"
          },
          {
            "id": "option",
            "name": "the description of an option",
            "state": "done",
            "finished": "2026-12-31T03:52:57Z"
          },
          {
            "id": "node",
            "name": "the description of a command and of a group",
            "state": "done",
            "finished": "2026-12-31T03:52:57Z"
          },
          {
            "id": "tests",
            "name": "each record, the tree in both styles and a typed name",
            "state": "done",
            "finished": "2026-12-31T03:54:33Z"
          }
        ],
        "started": "2026-12-31T03:52:25Z",
        "finished": "2026-12-31T03:54:33Z",
        "report": "The name of a choice and the description of an option, a command and a group are now kept without the spaces around them, so the tree and a typed word agree: a choice declared as ' Red ' is found by 'Red', 'red' and ' RED '. The value of a choice and the names of options stay as written. The public interface is unchanged. Four test classes gained one case each. The check of bottools-core passes with 1024 tests, none failed or skipped."
      },
      {
        "id": "s2",
        "name": "Discord's rules",
        "state": "done",
        "rows": [
          "command-rules",
          "option-rules",
          "rules-tests"
        ],
        "brief": "A definition that Discord would refuse is refused when it is built, with every problem at once",
        "kind": "work",
        "steps": [
          {
            "id": "texts",
            "name": "names, descriptions and lengths",
            "state": "done",
            "finished": "2026-12-31T03:57:25Z"
          },
          {
            "id": "nodes",
            "name": "commands and groups",
            "state": "done",
            "finished": "2026-12-31T03:57:25Z"
          },
          {
            "id": "options",
            "name": "the options of a command and their choices",
            "state": "done",
            "finished": "2026-12-31T03:57:25Z"
          },
          {
            "id": "freeze",
            "name": "the rules join the one pass",
            "state": "done",
            "finished": "2026-12-31T03:57:25Z"
          },
          {
            "id": "tests",
            "name": "what is reported, and the messages",
            "state": "done",
            "finished": "2026-12-31T04:00:02Z"
          }
        ],
        "started": "2026-12-31T03:54:33Z",
        "finished": "2026-12-31T04:00:02Z",
        "report": "A definition that Discord would refuse is now refused when it is built, with every problem at once, each with its command and its plugin. The rules cover names, descriptions, how many commands, groups, options and choices can stand together, the order of required options, lengths, ranges, kinds of channel, choices, and the 8000 characters of a whole command. They join the one pass over a definition, after the command model's own rules. No name is ever changed, and no message holds the value of a choice. The public interface is unchanged. Three new test classes hold 37 cases, and one landed case now expects an upper-case name to be refused. The checks pass: 1061 tests in bottools-core and 40 in bottools-data-sqlite, none failed or skipped."
      },
      {
        "id": "s3",
        "name": "The registration data",
        "state": "done",
        "rows": [
          "the-projection",
          "permission-and-contexts",
          "rules-tests",
          "json-comparison",
          "readme-changelog"
        ],
        "brief": "A tree becomes the commands Discord is given, with who sees each and where",
        "kind": "work",
        "steps": [
          {
            "id": "projection",
            "name": "the tree to JDA's data",
            "state": "done",
            "finished": "2026-12-31T04:04:34Z"
          },
          {
            "id": "files",
            "name": "the expected JSON",
            "state": "done",
            "finished": "2026-12-31T04:04:34Z"
          },
          {
            "id": "tests",
            "name": "the comparison, the permissions and contexts, and JDA's own checks",
            "state": "done",
            "finished": "2026-12-31T04:06:10Z"
          },
          {
            "id": "contributing",
            "name": "how an expected file is written",
            "state": "done",
            "finished": "2026-12-31T04:04:34Z"
          }
        ],
        "started": "2026-12-31T04:00:02Z",
        "finished": "2026-12-31T04:06:10Z",
        "report": "A tree of commands can now be turned into the data that registers it with Discord: one slash command for each command or group at the top, with its options, bounds and choices, in the order they were declared in. A command is shown to those who may run the least strict command under it. It stands in servers alone when everything under it runs only there or needs a level, and in direct messages with the bot as well otherwise. Nothing is sent to Discord. Three files of expected JSON, written by hand, hold the result, and the contributing guide says how such a file is written. JDA is shown to take every character that the rules take in a name, and a definition that stands at every limit. The public interface is unchanged. Four new test classes hold 14 cases. The check of bottools-core passes with 1075 tests, none failed or skipped."
      },
      {
        "id": "s4",
        "name": "Both styles registered alike",
        "state": "done",
        "rows": [
          "both-styles"
        ],
        "brief": "Each feature is registered the same whether it is written in a block or as a class",
        "kind": "work",
        "steps": [
          {
            "id": "table",
            "name": "the comparison of the registration",
            "state": "done",
            "finished": "2026-12-31T04:10:13Z"
          },
          {
            "id": "control",
            "name": "a case that sees every part of a registration",
            "state": "done",
            "finished": "2026-12-31T04:10:13Z"
          }
        ],
        "started": "2026-12-31T04:06:10Z",
        "finished": "2026-12-31T04:10:51Z",
        "report": "Every feature that can be written both in a block and as a class is now also compared by what Discord would be given to register it, and the two are alike in each case. One case more shows that this comparison can fail: another name, description, level, option, place of use or order of a group's commands gives another registration. Only one test class changed. The check of bottools-core passes with 1076 tests, none failed or skipped."
      },
      {
        "id": "s5",
        "name": "Proof",
        "state": "done",
        "rows": [
          "abi-dump-and-version"
        ],
        "brief": "The modules, the API reference and the umbrella's jars pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "modules",
            "name": "check bottools-core and bottools-data-sqlite",
            "state": "done",
            "finished": "2026-12-31T04:14:51Z"
          },
          {
            "id": "reference",
            "name": "the umbrella's jars and the aggregated reference",
            "state": "done",
            "finished": "2026-12-31T04:15:25Z"
          }
        ],
        "started": "2026-12-31T04:10:51Z",
        "finished": "2026-12-31T04:15:25Z",
        "report": "Every closing run passed. The check of bottools-core ran 1076 tests in 153 classes and that of bottools-data-sqlite 40 tests in 3, none failed or skipped, with the static analysis, the API reference and the comparison of the public interface. Run set by set, each new test class stands in its own set. The umbrella's sources and documentation jars hold what they should, and the aggregated API reference builds with every link resolved. The public interface and the version are unchanged.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 1,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 1's findings",
          "state": "done",
          "finished": "2026-12-31T04:20:44Z",
          "report": "The three gaps in the tests are closed: the limit of 8000 characters has a case for choices that a parser reads and for one of a number, the test of every limit holds texts of characters outside the basic plane and a choice whose value is a space, and the smoke test of the registration checks who sees a command and where. No main code changed. The check of bottools-core passes with 1077 tests, none failed or skipped."
        }
      ]
    },
    "open": [
      {
        "text": "A menu entry may have the name of a slash command, while the landed rule on repeated names and the path table tell commands apart by their path alone.",
        "raised": "plan-stage",
        "ref": "plan.md#11-interfaces-with-sibling-units",
        "shownOpen": "2026-12-31T03:38:55Z",
        "resolved": "2026-12-31T03:38:18Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-31T05:46:40Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-31T00:13:28Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-31T00:13:28Z",
          "ended": "2026-12-31T00:15:36Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-31T00:13:28Z"
          },
          "detail": "The interview for the plan is running: what the issue and the settled design leave open is being read out of the code and the documents.",
          "interview": [
            {
              "text": "Should the check of a command tree refuse a description or a choice name that is only whitespace, and a choice name with leading or trailing spaces?",
              "options": [
                "Refuse blank descriptions, blank choice names and padded choice names",
                "Refuse blank texts only",
                "Apply the length limits only, as JDA does"
              ],
              "answer": "A description and a choice name are trimmed first, and the length limits apply to the trimmed text.",
              "asked": "2026-12-31T00:15:36Z",
              "answered": "2026-12-31T01:57:55Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-31T01:57:55Z",
          "ended": "2026-12-31T02:48:08Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-31T01:57:55Z"
          },
          "detail": "Answered: a description and a choice name are trimmed first, and the length limits apply to the trimmed text.",
          "interview": [
            {
              "text": "Should the check of a command tree refuse a description or a choice name that is only whitespace, and a choice name with leading or trailing spaces?",
              "options": [
                "Refuse blank descriptions, blank choice names and padded choice names",
                "Refuse blank texts only",
                "Apply the length limits only, as JDA does"
              ],
              "answer": "A description and a choice name are trimmed first, and the length limits apply to the trimmed text.",
              "asked": "2026-12-31T00:15:36Z",
              "answered": "2026-12-31T01:57:55Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-31T02:48:08Z",
          "ended": "2026-12-31T03:50:32Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-31T03:49:03Z"
          },
          "detail": "The consequences are written: nothing public changes, one known gap of each of #110, #111 and #112 is closed, #127 has to change two landed places together before a menu entry can have the name of a slash command, and what Discord itself answers stays open until #7 registers the first commands.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-31T02:48:08Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-31T02:48:08Z",
                "finished": "2026-12-31T03:22:34Z",
                "report": "The unit's scope and seams hold on the current code, with Discord's rules standing in `command.definition` beside the model's own, and the spaces around a description and a choice's name left out before any limit applies."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-31T03:22:34Z",
                "finished": "2026-12-31T03:30:49Z",
                "report": "The plan is drafted in full: eight rules of Discord's in the one pass of the freeze, one function that turns a tree into the data that registers it, three expected JSON files, and five stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-31T03:30:49Z",
                "finished": "2026-12-31T03:38:55Z",
                "report": "The plan agrees with the landed code and is whole; it now also says that a menu entry may have the name of a slash command, which the rule on repeated names and the path table have to allow once menus exist.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-31T03:38:55Z",
                "finished": "2026-12-31T03:49:03Z",
                "report": "The consequences are written: nothing public changes, one known gap of each of #110, #111 and #112 is closed, #127 has to change two landed places together before a menu entry can have the name of a slash command, and what Discord itself answers stays open until #7 registers the first commands."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-31T03:49:03Z",
                "finished": "2026-12-31T03:50:32Z",
                "report": "The plan is checked and accepted, with nothing left open."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-31T03:50:32Z",
          "ended": "2026-12-31T03:52:25Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-31T03:50:32Z"
          },
          "detail": "The plan is checked and accepted, with nothing left open.",
          "branch": "feat/issue-113-command-registration"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-31T03:52:25Z",
          "ended": "2026-12-31T04:16:12Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-31T04:15:25Z",
            "note": "s5 reported done; Quality Review next"
          },
          "detail": "Every closing run passed. The check of bottools-core ran 1076 tests in 153 classes and that of bottools-data-sqlite 40 tests in 3, none failed or skipped, with the static analysis, the API reference and the comparison of the public interface. Run set by set, each new test class stands in its own set. The umbrella's sources and documentation jars hold what they should, and the aggregated API reference builds with every link resolved. The public interface and the version are unchanged.",
          "stages": [
            {
              "id": "s1",
              "name": "Texts without the spaces around them",
              "state": "done",
              "rows": [
                "command-rules",
                "option-rules"
              ],
              "brief": "A description and the name of a choice are kept without the spaces around them, so the tree, the registration and a typed word agree",
              "kind": "work",
              "steps": [
                {
                  "id": "choice",
                  "name": "the name of a choice",
                  "state": "done",
                  "finished": "2026-12-31T03:52:57Z"
                },
                {
                  "id": "option",
                  "name": "the description of an option",
                  "state": "done",
                  "finished": "2026-12-31T03:52:57Z"
                },
                {
                  "id": "node",
                  "name": "the description of a command and of a group",
                  "state": "done",
                  "finished": "2026-12-31T03:52:57Z"
                },
                {
                  "id": "tests",
                  "name": "each record, the tree in both styles and a typed name",
                  "state": "done",
                  "finished": "2026-12-31T03:54:33Z"
                }
              ],
              "started": "2026-12-31T03:52:25Z",
              "finished": "2026-12-31T03:54:33Z",
              "report": "The name of a choice and the description of an option, a command and a group are now kept without the spaces around them, so the tree and a typed word agree: a choice declared as ' Red ' is found by 'Red', 'red' and ' RED '. The value of a choice and the names of options stay as written. The public interface is unchanged. Four test classes gained one case each. The check of bottools-core passes with 1024 tests, none failed or skipped."
            },
            {
              "id": "s2",
              "name": "Discord's rules",
              "state": "done",
              "rows": [
                "command-rules",
                "option-rules",
                "rules-tests"
              ],
              "brief": "A definition that Discord would refuse is refused when it is built, with every problem at once",
              "kind": "work",
              "steps": [
                {
                  "id": "texts",
                  "name": "names, descriptions and lengths",
                  "state": "done",
                  "finished": "2026-12-31T03:57:25Z"
                },
                {
                  "id": "nodes",
                  "name": "commands and groups",
                  "state": "done",
                  "finished": "2026-12-31T03:57:25Z"
                },
                {
                  "id": "options",
                  "name": "the options of a command and their choices",
                  "state": "done",
                  "finished": "2026-12-31T03:57:25Z"
                },
                {
                  "id": "freeze",
                  "name": "the rules join the one pass",
                  "state": "done",
                  "finished": "2026-12-31T03:57:25Z"
                },
                {
                  "id": "tests",
                  "name": "what is reported, and the messages",
                  "state": "done",
                  "finished": "2026-12-31T04:00:02Z"
                }
              ],
              "started": "2026-12-31T03:54:33Z",
              "finished": "2026-12-31T04:00:02Z",
              "report": "A definition that Discord would refuse is now refused when it is built, with every problem at once, each with its command and its plugin. The rules cover names, descriptions, how many commands, groups, options and choices can stand together, the order of required options, lengths, ranges, kinds of channel, choices, and the 8000 characters of a whole command. They join the one pass over a definition, after the command model's own rules. No name is ever changed, and no message holds the value of a choice. The public interface is unchanged. Three new test classes hold 37 cases, and one landed case now expects an upper-case name to be refused. The checks pass: 1061 tests in bottools-core and 40 in bottools-data-sqlite, none failed or skipped."
            },
            {
              "id": "s3",
              "name": "The registration data",
              "state": "done",
              "rows": [
                "the-projection",
                "permission-and-contexts",
                "rules-tests",
                "json-comparison",
                "readme-changelog"
              ],
              "brief": "A tree becomes the commands Discord is given, with who sees each and where",
              "kind": "work",
              "steps": [
                {
                  "id": "projection",
                  "name": "the tree to JDA's data",
                  "state": "done",
                  "finished": "2026-12-31T04:04:34Z"
                },
                {
                  "id": "files",
                  "name": "the expected JSON",
                  "state": "done",
                  "finished": "2026-12-31T04:04:34Z"
                },
                {
                  "id": "tests",
                  "name": "the comparison, the permissions and contexts, and JDA's own checks",
                  "state": "done",
                  "finished": "2026-12-31T04:06:10Z"
                },
                {
                  "id": "contributing",
                  "name": "how an expected file is written",
                  "state": "done",
                  "finished": "2026-12-31T04:04:34Z"
                }
              ],
              "started": "2026-12-31T04:00:02Z",
              "finished": "2026-12-31T04:06:10Z",
              "report": "A tree of commands can now be turned into the data that registers it with Discord: one slash command for each command or group at the top, with its options, bounds and choices, in the order they were declared in. A command is shown to those who may run the least strict command under it. It stands in servers alone when everything under it runs only there or needs a level, and in direct messages with the bot as well otherwise. Nothing is sent to Discord. Three files of expected JSON, written by hand, hold the result, and the contributing guide says how such a file is written. JDA is shown to take every character that the rules take in a name, and a definition that stands at every limit. The public interface is unchanged. Four new test classes hold 14 cases. The check of bottools-core passes with 1075 tests, none failed or skipped."
            },
            {
              "id": "s4",
              "name": "Both styles registered alike",
              "state": "done",
              "rows": [
                "both-styles"
              ],
              "brief": "Each feature is registered the same whether it is written in a block or as a class",
              "kind": "work",
              "steps": [
                {
                  "id": "table",
                  "name": "the comparison of the registration",
                  "state": "done",
                  "finished": "2026-12-31T04:10:13Z"
                },
                {
                  "id": "control",
                  "name": "a case that sees every part of a registration",
                  "state": "done",
                  "finished": "2026-12-31T04:10:13Z"
                }
              ],
              "started": "2026-12-31T04:06:10Z",
              "finished": "2026-12-31T04:10:51Z",
              "report": "Every feature that can be written both in a block and as a class is now also compared by what Discord would be given to register it, and the two are alike in each case. One case more shows that this comparison can fail: another name, description, level, option, place of use or order of a group's commands gives another registration. Only one test class changed. The check of bottools-core passes with 1076 tests, none failed or skipped."
            },
            {
              "id": "s5",
              "name": "Proof",
              "state": "done",
              "rows": [
                "abi-dump-and-version"
              ],
              "brief": "The modules, the API reference and the umbrella's jars pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "modules",
                  "name": "check bottools-core and bottools-data-sqlite",
                  "state": "done",
                  "finished": "2026-12-31T04:14:51Z"
                },
                {
                  "id": "reference",
                  "name": "the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-31T04:15:25Z"
                }
              ],
              "started": "2026-12-31T04:10:51Z",
              "finished": "2026-12-31T04:15:25Z",
              "report": "Every closing run passed. The check of bottools-core ran 1076 tests in 153 classes and that of bottools-data-sqlite 40 tests in 3, none failed or skipped, with the static analysis, the API reference and the comparison of the public interface. Run set by set, each new test class stands in its own set. The umbrella's sources and documentation jars hold what they should, and the aggregated API reference builds with every link resolved. The public interface and the version are unchanged.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-31T04:16:12Z",
          "ended": "2026-12-31T04:19:55Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-31T04:16:12Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-31",
              "at": "2026-12-31T04:19:55Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "The code review has no finding, and all 1116 tests pass. The three findings, all minor, are gaps in the tests. The limit of 8,000 characters had no case for a choice that a parser reads, nor for one of a number option. The test of a definition at every limit held no character outside Unicode's basic plane. The smoke test of the registration stated a level and never looked at it. They touch the tests of Discord's rules and the default permission. The fixes were made on the spot."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-31T04:19:55Z",
          "ended": "2026-12-31T04:23:09Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-31T04:20:44Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The three gaps in the tests are closed: the limit of 8000 characters has a case for choices that a parser reads and for one of a number, the test of every limit holds texts of characters outside the basic plane and a choice whose value is a space, and the smoke test of the registration checks who sees a command and where. No main code changed. The check of bottools-core passes with 1077 tests, none failed or skipped.",
          "remediation": {
            "pass": 1,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-31T04:20:44Z",
                "report": "The three gaps in the tests are closed: the limit of 8000 characters has a case for choices that a parser reads and for one of a number, the test of every limit holds texts of characters outside the basic plane and a choice whose value is a space, and the smoke test of the registration checks who sees a command and where. No main code changed. The check of bottools-core passes with 1077 tests, none failed or skipped."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-31",
              "at": "2026-12-31T04:19:55Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "The code review has no finding, and all 1116 tests pass. The three findings, all minor, are gaps in the tests. The limit of 8,000 characters had no case for a choice that a parser reads, nor for one of a number option. The test of a definition at every limit held no character outside Unicode's basic plane. The smoke test of the registration stated a level and never looked at it. They touch the tests of Discord's rules and the default permission. The fixes were made on the spot."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-31T04:23:09Z",
          "ended": "2026-12-31T05:33:53Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-31T05:31:38Z",
            "note": "8 of 8 stages done"
          },
          "detail": "Document: 8 of 8 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-31T04:23:09Z",
                "finished": "2026-12-31T04:32:39Z",
                "report": "The review found 7 places where the documentation in the code is unclear or says less than the code does. Their wording is being corrected; the code itself does not change."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile the documentation",
                "state": "done",
                "started": "2026-12-31T04:32:39Z",
                "finished": "2026-12-31T04:48:51Z",
                "report": "The documentation in the code is corrected in 13 files, a second review's 5 small notes included, and the API reference builds with no warning. All 1077 tests of bottools-core pass. The plan is being compared with what was built."
              },
              {
                "id": "dokka-check",
                "name": "API reference check",
                "state": "done",
                "finished": "2026-12-31T04:48:51Z",
                "report": "The documentation in the code is corrected in 13 files, a second review's 5 small notes included, and the API reference builds with no warning. All 1077 tests of bottools-core pass. The plan is being compared with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan",
                "state": "done",
                "started": "2026-12-31T04:48:51Z",
                "finished": "2026-12-31T05:13:40Z",
                "report": "The record of what was built is written. The build matches the plan in behaviour; the tests, the documentation in the code and the comments hold more than the plan lists. No open point is left."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-31T05:13:40Z",
                "finished": "2026-12-31T05:14:51Z",
                "report": "Two rows have their outcome. readme-changelog: the README says that nothing registers or runs a command yet and that a failed build also names what Discord would refuse; the changelog has one entry under Unreleased, with no version change. what-builds-on-the-registration: #116, #126 and #127 build on this unit; #127 has to let a menu entry and a slash command share a name, in two places at once; #7 makes the first registration with Discord and settles the five assumptions that need its answer. The issue's 34 pages are being written."
              },
              {
                "id": "bluf-files",
                "name": "BLUF files",
                "state": "done",
                "started": "2026-12-31T05:14:51Z",
                "finished": "2026-12-31T05:18:12Z",
                "report": "The issue's 34 pages are written and linked from the plan. Every link in them resolves. The state boards come next."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-31T05:18:12Z",
                "finished": "2026-12-31T05:26:13Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-31T05:26:13Z",
                "finished": "2026-12-31T05:31:38Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-31T05:33:53Z",
          "ended": "2026-12-31T05:34:51Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-31T05:33:53Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-31T05:34:51Z",
          "ended": "2026-12-31T05:46:40Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-31T05:43:49Z"
          },
          "detail": "Landed in PR #142."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-31",
        "at": "2026-12-31T04:19:55Z",
        "findings": {
          "documentation": 0,
          "test": 3,
          "code": 0
        },
        "severity": {
          "minor": 3,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "The code review has no finding, and all 1116 tests pass. The three findings, all minor, are gaps in the tests. The limit of 8,000 characters had no case for a choice that a parser reads, nor for one of a number option. The test of a definition at every limit held no character outside Unicode's basic plane. The smoke test of the registration stated a level and never looked at it. They touch the tests of Discord's rules and the default permission. The fixes were made on the spot."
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
        "since": "2026-12-31T00:15:36Z",
        "ended": "2026-12-31T01:57:55Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-31T04:23:09Z",
          "finished": "2026-12-31T04:32:39Z",
          "report": "The review found 7 places where the documentation in the code is unclear or says less than the code does. Their wording is being corrected; the code itself does not change."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile the documentation",
          "state": "done",
          "started": "2026-12-31T04:32:39Z",
          "finished": "2026-12-31T04:48:51Z",
          "report": "The documentation in the code is corrected in 13 files, a second review's 5 small notes included, and the API reference builds with no warning. All 1077 tests of bottools-core pass. The plan is being compared with what was built."
        },
        {
          "id": "dokka-check",
          "name": "API reference check",
          "state": "done",
          "finished": "2026-12-31T04:48:51Z",
          "report": "The documentation in the code is corrected in 13 files, a second review's 5 small notes included, and the API reference builds with no warning. All 1077 tests of bottools-core pass. The plan is being compared with what was built."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan",
          "state": "done",
          "started": "2026-12-31T04:48:51Z",
          "finished": "2026-12-31T05:13:40Z",
          "report": "The record of what was built is written. The build matches the plan in behaviour; the tests, the documentation in the code and the comments hold more than the plan lists. No open point is left."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-31T05:13:40Z",
          "finished": "2026-12-31T05:14:51Z",
          "report": "Two rows have their outcome. readme-changelog: the README says that nothing registers or runs a command yet and that a failed build also names what Discord would refuse; the changelog has one entry under Unreleased, with no version change. what-builds-on-the-registration: #116, #126 and #127 build on this unit; #127 has to let a menu entry and a slash command share a name, in two places at once; #7 makes the first registration with Discord and settles the five assumptions that need its answer. The issue's 34 pages are being written."
        },
        {
          "id": "bluf-files",
          "name": "BLUF files",
          "state": "done",
          "started": "2026-12-31T05:14:51Z",
          "finished": "2026-12-31T05:18:12Z",
          "report": "The issue's 34 pages are written and linked from the plan. Every link in them resolves. The state boards come next."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-31T05:18:12Z",
          "finished": "2026-12-31T05:26:13Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-31T05:26:13Z",
          "finished": "2026-12-31T05:31:38Z"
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
      "note": "written on this board at sized from #5's findings on testing without Discord, on access and on the old command kinds, the parent design's findings on Discord's platform rules, and architecture §2.3, with this unit's row in §13.1; the code, the README, the changelog and the ABI dump are read as #112 left them"
    },
    {
      "column": "considered",
      "label": "Architecture final, in #5's run",
      "date": "2026-12-28",
      "ref": "../architecture.md",
      "note": "the options #5's architecture weighed for this unit: §7.4, its non-goals (§4), its assumptions (§3) and the contracts of §13.2, with the findings behind them, and the place of the rules, which #111's plan leaves open; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-31",
      "ref": "plan.md",
      "note": "five stages, from the texts without the spaces around them to one that proves the modules and the API reference, with the consequences; the plan settles the two options left open, the package of the rules and the comparison as structures, and adds the options it weighed on the patterns of a name, the place where a text is trimmed, the order of options, the projection and the guards of the expected files"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-31",
      "ref": "PR #142",
      "note": "merged as f6d7f94"
    }
  ],
  "trail": [
    {
      "date": "2026-12-31",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-31",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Your answer to one question on blank and padded texts.)"
    },
    {
      "date": "2026-12-31",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-31",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's scope and seams hold on the current code, with Discord's rules standing in `command.definition` beside the model's own, and the spaces around a description and a choice's name left out before any limit applies."
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full: eight rules of Discord's in the one pass of the freeze, one function that turns a tree into the data that registers it, three expected JSON files, and five stages."
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan agrees with the landed code and is whole; it now also says that a menu entry may have the name of a slash command, which the rule on repeated names and the path table have to allow once menus exist."
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Open point resolved: A menu entry may have the name of a slash command, while the landed rule on repeated names and the path table tell commands apart by their path alone.",
      "ref": "plan.md#11-interfaces-with-sibling-units"
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are written: nothing public changes, one known gap of each of #110, #111 and #112 is closed, #127 has to change two landed places together before a menu entry can have the name of a slash command, and what Discord itself answers stays open until #7 registers the first commands."
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Branch `feat/issue-113-command-registration` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "s1 done; s2 current: Discord's rules"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "s2 done; s3 current: The registration data"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "s3 done; s4 current: Both styles registered alike"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "s4 done; s5 current: Proof"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Implementation done (5 stages); Quality Review next"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Quality Review 1: changes requested, 3 findings (3 minor; 3 test)"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Correction: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Reconcile the documentation current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Reconcile the plan current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: BLUF files current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Landed in PR #142, merge f6d7f94",
      "ref": "PR #142"
    }
  ],
  "rows": [
    {
      "id": "command-rules",
      "group": "Code",
      "name": "Discord's rules on commands and groups",
      "system": "command-model",
      "where": "`bottools-core`: the pass of the freeze",
      "gap": {
        "kind": "missing",
        "summary": "The freeze gives a tree for commands that Discord refuses. It applies eight rules, all of them the model's own: nothing looks at the pattern, the case or the length of a name, at the length of a description, at how many commands stand at one place, or at the size of a whole command.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DefinitionRules.kt:27` — the list of rules, the model's own alone",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt:20` — the one pass, which applies that list",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/CommandPath.kt:11` — the words of a path are taken as given",
          "`../111-command-definition/consequences.md:179` — the gap as unit 2 recorded it"
        ],
        "source": "../../research/discord-platform-rules.md §3.1",
        "link": "../../research/discord-platform-rules.md#31-application-commands"
      },
      "options": [
        {
          "id": "rules-in-the-freeze",
          "name": "Discord's rules in the one pass of the freeze, each broken rule a violation",
          "verdict": "accepted",
          "why": "`build()` returns the tree or everything that is wrong with it, Discord's faults beside the model's. The rules cover the pattern, the case and the lengths, 25 subcommands at one place, 100 slash commands, 8,000 characters for one command, and a name that is unique for its type.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-registration"
        },
        {
          "id": "jda-as-validator",
          "name": "JDA's own checks as the validator",
          "verdict": "declined",
          "why": "JDA throws at the first fault it meets, and the library reports all of them. JDA's pattern for a name is also looser than Discord's, and no check of the 8,000 characters was found in it.",
          "source": "../../research/discord-platform-rules.md §2, §4",
          "link": "../../research/discord-platform-rules.md#2-bottom-line"
        },
        {
          "id": "where-the-rules-stand",
          "name": "The package the rules stand in: `command.registration` or `command.definition`",
          "verdict": "deferred",
          "why": "The phase design lists them under `command.registration`. That package uses `command.definition`, so a rule kept there would make the two use each other. The plan of #111 leaves the choice to this unit.",
          "source": "../111-command-definition/plan.md §5.8",
          "link": "../111-command-definition/plan.md#58-the-freeze-and-its-rules"
        },
        {
          "id": "one-pattern-of-a-name",
          "name": "One of the two patterns of a name alone, Discord's documented one or JDA's",
          "verdict": "declined",
          "why": "Each takes characters that the other refuses, and a name that JDA refuses cannot be sent.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-names"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "What Discord would refuse of a definition is a violation of the freeze, found in the same pass as the command model's own rules.",
            "ref": "plan.md#53-where-the-rules-stand",
            "excerpt": {
              "ref": "plan.md#53-where-the-rules-stand",
              "heading": "5.3 Where the rules stand",
              "paragraph": "The rules are in `command.definition`, beside the model's. The freeze applies them, and they read the expanded definition, both of that package. In `command.registration` the two packages would use each other, which the phase design's §5.2 rules out (\"There are no cycles\"). So `command.registration` holds the projection alone, and uses `definition`, `option` and `access`. The phase design's §5.1 lists the rules under `command.registration`; it takes the first dated note of §7.",
              "hash": "45dad8edf039"
            }
          },
          {
            "text": "At one place of a definition, the model's faults are reported before Discord's.",
            "ref": "plan.md#53-where-the-rules-stand",
            "excerpt": {
              "ref": "plan.md#53-where-the-rules-stand",
              "heading": "5.3 Where the rules stand",
              "paragraph": "The rules are in `command.definition`, beside the model's. The freeze applies them, and they read the expanded definition, both of that package. In `command.registration` the two packages would use each other, which the phase design's §5.2 rules out (\"There are no cycles\"). So `command.registration` holds the projection alone, and uses `definition`, `option` and `access`. The phase design's §5.1 lists the rules under `command.registration`; it takes the first dated note of §7.",
              "hash": "45dad8edf039"
            }
          },
          {
            "text": "Discord's rules stand in `command.definition`, because the freeze applies them and they read its expanded definition.",
            "ref": "plan.md#53-where-the-rules-stand",
            "excerpt": {
              "ref": "plan.md#53-where-the-rules-stand",
              "heading": "5.3 Where the rules stand",
              "paragraph": "The rules are in `command.definition`, beside the model's. The freeze applies them, and they read the expanded definition, both of that package. In `command.registration` the two packages would use each other, which the phase design's §5.2 rules out (\"There are no cycles\"). So `command.registration` holds the projection alone, and uses `definition`, `option` and `access`. The phase design's §5.1 lists the rules under `command.registration`; it takes the first dated note of §7.",
              "hash": "45dad8edf039"
            }
          },
          {
            "text": "The name of a command or a group is refused where Discord would refuse it, and never changed.",
            "ref": "plan.md#55-names",
            "excerpt": {
              "ref": "plan.md#55-names",
              "heading": "5.5 Names",
              "paragraph": "One function holds a name of a command, a group and an option to the same three things. It reports the length first, then the characters, then the case. · The characters. A name keeps both patterns: Discord's as its documentation writes it, and JDA's own check. Each takes characters the other refuses, and a name that JDA refuses cannot be sent. They stand apart, each word for word as its source has it, so that either can be held against that source:",
              "hash": "7a35878ea64b"
            }
          },
          {
            "text": "A name keeps both the pattern of Discord's documentation and JDA's own, since each takes characters that the other refuses.",
            "ref": "plan.md#55-names",
            "excerpt": {
              "ref": "plan.md#55-names",
              "heading": "5.5 Names",
              "paragraph": "One function holds a name of a command, a group and an option to the same three things. It reports the length first, then the characters, then the case. · The characters. A name keeps both patterns: Discord's as its documentation writes it, and JDA's own check. Each takes characters the other refuses, and a name that JDA refuses cannot be sent. They stand apart, each word for word as its source has it, so that either can be held against that source:",
              "hash": "7a35878ea64b"
            }
          },
          {
            "text": "A description is kept without the spaces around it.",
            "ref": "plan.md#52-texts-without-the-spaces-around-them",
            "excerpt": {
              "ref": "plan.md#52-texts-without-the-spaces-around-them",
              "heading": "5.2 Texts without the spaces around them",
              "paragraph": "The rule is Kotlin's `trim()`: whitespace of every kind at both ends goes, line breaks and no-break spaces included; what stands inside stays. · Where. Each text is trimmed by the record that holds it, when the record is made: the name of a choice in `Choice`; the description of an option in `OptionSpec`; the description of a command or a group in `NodeFacts`. All readers read these records, so all agree. · Why not in one step of the freeze. A handler reads its option by the very key it declared (`context[option]`, `command/context/CommandContext.kt:55`), so the freeze cannot put a trimmed …",
              "hash": "e932e2d043db"
            }
          },
          {
            "text": "A description has 1 to 100 characters once those spaces are left out, so a blank one is refused for its length.",
            "ref": "plan.md#52-texts-without-the-spaces-around-them",
            "excerpt": {
              "ref": "plan.md#52-texts-without-the-spaces-around-them",
              "heading": "5.2 Texts without the spaces around them",
              "paragraph": "The rule is Kotlin's `trim()`: whitespace of every kind at both ends goes, line breaks and no-break spaces included; what stands inside stays. · Where. Each text is trimmed by the record that holds it, when the record is made: the name of a choice in `Choice`; the description of an option in `OptionSpec`; the description of a command or a group in `NodeFacts`. All readers read these records, so all agree. · Why not in one step of the freeze. A handler reads its option by the very key it declared (`context[option]`, `command/context/CommandContext.kt:55`), so the freeze cannot put a trimmed …",
              "hash": "e932e2d043db"
            }
          },
          {
            "text": "Each command or group at the top after the hundredth is reported, whichever plugin declared it.",
            "ref": "plan.md#54-the-rules",
            "excerpt": {
              "ref": "plan.md#54-the-rules",
              "heading": "5.4 The rules",
              "paragraph": "In the messages, `<n>` and the like stand for values.",
              "hash": "e8bbf3339456"
            }
          },
          {
            "text": "A group holds at most 25 commands and groups.",
            "ref": "plan.md#54-the-rules",
            "excerpt": {
              "ref": "plan.md#54-the-rules",
              "heading": "5.4 The rules",
              "paragraph": "In the messages, `<n>` and the like stand for values.",
              "hash": "e8bbf3339456"
            }
          },
          {
            "text": "A command at the top has at most 8,000 characters with everything in it, a limit that JDA does not check.",
            "ref": "plan.md#56-lengths-and-the-size-of-a-command",
            "excerpt": {
              "ref": "plan.md#56-lengths-and-the-size-of-a-command",
              "heading": "5.6 Lengths, and the size of a command",
              "paragraph": "A length is a number of code points, as JDA counts: one emoji of one code point is one character. · The limits are JDA's constants, so the rules and JDA cannot differ on them. One is this library's own, the 8,000 characters, for which JDA has no constant and no check. · The size of a command at the top is the sum of the names, the descriptions and the values of the command and of everything under it: each group and leaf, each option, and each choice with its name and its value. The value of a choice counts as the text Discord is given for it, or, for a number, as the number's own text …",
              "hash": "69ff3b839af4"
            }
          }
        ],
        "defense": "One pass finds every fault, so whoever wrote a definition sees Discord's rules and the model's together, before anything is sent. The plan settles the place that was left open: the rules stand in `command.definition`, since in `command.registration` the two packages would use each other. The limits are JDA's own constants, so the two cannot differ on them. The 8,000 characters are the one limit the library states itself, because JDA has no constant for it and no check.",
        "steps": [
          {
            "id": "s1.node",
            "what": "Keep the description of a command and of a group without the spaces around it.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-commanddefinitioncommandnodekt"
          },
          {
            "id": "s2.texts",
            "what": "Add what a name, a description and a length have to be.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordTexts.kt"
            ],
            "check": "`./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#63-commanddefinitiondiscordtextskt"
          },
          {
            "id": "s2.nodes",
            "what": "Add the five rules on commands and groups, and the list of all of Discord's rules.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordRules.kt"
            ],
            "check": "`./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#64-commanddefinitiondiscordruleskt"
          },
          {
            "id": "s2.freeze",
            "what": "Apply Discord's rules in the pass of the freeze, after the model's.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DefinitionRules.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandViolation.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTreeBuilder.kt"
            ],
            "check": "`./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#66-the-landed-files-of-the-freeze"
          }
        ],
        "tests": [
          "component — `DiscordRulesTest` (new, 8 cases): names, descriptions, how many commands stand at one place, and the size of a command",
          "component — `CommandTreeTest` (amended, one case more): the descriptions of a tree have no spaces around them, in both styles",
          "deterministic — `DiscordTextsDeterministicTest` (new, 14 cases, shared): every message and the order of the reports",
          "gating — `RegistrationGatingTest` (new, 2 cases, shared): a definition that Discord would refuse gives every problem at once"
        ],
        "risks": [
          "A definition that builds today can be refused; nothing is published and no built module defines a command",
          "That Discord counts code points, as JDA does, and takes every name that both patterns take, is assumed until #7 registers the first commands",
          "A description of zero-width characters alone passes, because `trim()` does not take them for whitespace"
        ],
        "source": "plan.md §3, §5.2 to §5.6, §6.2 to §6.4, §6.6, §8.2 to §8.4, §9",
        "link": "plan.md#54-the-rules"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`DISCORD_RULES` was added to the one pass of the freeze, which gives a violation for each thing that Discord would refuse.",
            "state": "as-planned"
          },
          {
            "text": "The pass was given the model's rules first and Discord's after them, and one test case holds that order at one command.",
            "state": "as-planned"
          },
          {
            "text": "The rules were written in `command.definition`: `DiscordTexts.kt`, `DiscordRules.kt` and `DiscordOptionRules.kt`.",
            "state": "as-planned"
          },
          {
            "text": "A name was given up to three messages, for its length, its characters and its case. It stays as it was declared.",
            "state": "as-planned"
          },
          {
            "text": "Both patterns were kept, each as its source writes it, and a name has to match the two.",
            "state": "as-planned"
          },
          {
            "text": "`NodeFacts` was built to trim the description of a command and of a group, in both styles.",
            "state": "as-planned"
          },
          {
            "text": "The length of a description was limited to 1 to 100 characters, counted in code points. A blank one is reported with a length of 0.",
            "state": "as-planned"
          },
          {
            "text": "Each command or group at the top after the hundredth is reported with its number, counted over all plugins.",
            "state": "as-planned"
          },
          {
            "text": "A group of more than 25 commands and groups is reported with how many it holds, at either level.",
            "state": "as-planned"
          },
          {
            "text": "The size of a command at the top was built as the sum of the names, descriptions and values in it. 8,000 is taken, and 8,001 is reported.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `nameProblems` gives the order of the problems of a name, and says that a name which Discord takes has none.",
            "why": "The later units that build on this internal function read it there.",
            "when": "Implementation, stage `s2`",
            "ref": "9018eae",
            "link": "final-implementation.md#the-kdoc-says-more"
          },
          {
            "what": "The KDoc and the comments of `DiscordTexts.kt` and `DiscordRules.kt` also say that a description is measured as it is given, how the characters of an emoji are counted, which characters JDA takes in a name, and why the limit on options holds for a group.",
            "why": "The later units that build on these internal functions read them there.",
            "when": "Document, reconciling the documentation",
            "ref": "f89b3b3",
            "link": "final-implementation.md#the-kdoc-says-more"
          }
        ]
      }
    },
    {
      "id": "option-rules",
      "group": "Code",
      "name": "Discord's rules on options and choices",
      "system": "command-model",
      "where": "`bottools-core`: the pass of the freeze",
      "gap": {
        "kind": "missing",
        "summary": "Most faults of an option go unreported. A factory checks nothing by design, and the freeze reports three faults alone: a name declared twice, a greedy option that is not the last, and a default the option would refuse. An empty range, two choices of one name, or a required option after an optional one still gives a tree.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionFactories.kt:20` — a faulty definition makes a key too",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DefinitionRules.kt:72` — the first of the three rules on options",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionSpec.kt:18` — what an option was declared with, which the rules can read",
          "`../110-command-options/plan.md:2041` — the faults that unit 1 left to this one"
        ],
        "source": "../../research/discord-platform-rules.md §3.1",
        "link": "../../research/discord-platform-rules.md#31-application-commands"
      },
      "options": [
        {
          "id": "option-faults-at-the-freeze",
          "name": "The rules on options in the same pass of the freeze",
          "verdict": "accepted",
          "why": "They cover 25 options at one place with the required ones first, at most 25 choices, and the pattern and the lengths of names and texts. The plan of #110 adds what its factories leave unchecked: two choice names equal in any ASCII case, a choice outside its option's bounds, and a range or a length that is empty or wider than Discord's.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-registration"
        },
        {
          "id": "a-factory-that-throws",
          "name": "A factory that throws for a faulty option",
          "verdict": "declined",
          "why": "A declaration only records, in both styles. A name or a list of choices that Discord would refuse is a violation at the freeze.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-options"
        },
        {
          "id": "texts-trimmed-in-the-freeze",
          "name": "The same texts trimmed in one step of the freeze",
          "verdict": "declined",
          "why": "A handler reads an option by the very key it declared, so the freeze cannot put a trimmed copy in its place.",
          "link": "plan.md#52-texts-without-the-spaces-around-them",
          "source": "plan.md §5.2"
        },
        {
          "id": "texts-trimmed-in-the-factories",
          "name": "The same texts trimmed in the option factories",
          "verdict": "declined",
          "why": "The same step would stand sixteen times in one file.",
          "link": "plan.md#52-texts-without-the-spaces-around-them",
          "source": "plan.md §5.2"
        },
        {
          "id": "options-reordered",
          "name": "The required options moved to the front",
          "verdict": "declined",
          "why": "The order of the options is also the order in which arguments are typed, so a required option that stands too late is reported.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-options-of-a-command"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A command has at most 25 options.",
            "ref": "plan.md#57-the-options-of-a-command",
            "excerpt": {
              "ref": "plan.md#57-the-options-of-a-command",
              "heading": "5.7 The options of a command",
              "paragraph": "How many, and which first. At most 25. An option is required when a person has to give it: neither optional, nor with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are typed. · Bounds. A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with `NaN` counts as empty, …",
              "hash": "c6eb7e008b01"
            }
          },
          {
            "text": "Each required option that stands after one that is not is reported, and no option is moved.",
            "ref": "plan.md#57-the-options-of-a-command",
            "excerpt": {
              "ref": "plan.md#57-the-options-of-a-command",
              "heading": "5.7 The options of a command",
              "paragraph": "How many, and which first. At most 25. An option is required when a person has to give it: neither optional, nor with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are typed. · Bounds. A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with `NaN` counts as empty, …",
              "hash": "c6eb7e008b01"
            }
          },
          {
            "text": "An empty length or range is reported as one that holds nothing.",
            "ref": "plan.md#57-the-options-of-a-command",
            "excerpt": {
              "ref": "plan.md#57-the-options-of-a-command",
              "heading": "5.7 The options of a command",
              "paragraph": "How many, and which first. At most 25. An option is required when a person has to give it: neither optional, nor with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are typed. · Bounds. A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with `NaN` counts as empty, …",
              "hash": "c6eb7e008b01"
            }
          },
          {
            "text": "A length, a range and the kinds of a channel stay within what Discord takes.",
            "ref": "plan.md#57-the-options-of-a-command",
            "excerpt": {
              "ref": "plan.md#57-the-options-of-a-command",
              "heading": "5.7 The options of a command",
              "paragraph": "How many, and which first. At most 25. An option is required when a person has to give it: neither optional, nor with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are typed. · Bounds. A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with `NaN` counts as empty, …",
              "hash": "c6eb7e008b01"
            }
          },
          {
            "text": "An option has at most 25 choices.",
            "ref": "plan.md#57-the-options-of-a-command",
            "excerpt": {
              "ref": "plan.md#57-the-options-of-a-command",
              "heading": "5.7 The options of a command",
              "paragraph": "How many, and which first. At most 25. An option is required when a person has to give it: neither optional, nor with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are typed. · Bounds. A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with `NaN` counts as empty, …",
              "hash": "c6eb7e008b01"
            }
          },
          {
            "text": "The name of a choice is kept without the spaces around it, so that a typed word finds it.",
            "ref": "plan.md#52-texts-without-the-spaces-around-them",
            "excerpt": {
              "ref": "plan.md#52-texts-without-the-spaces-around-them",
              "heading": "5.2 Texts without the spaces around them",
              "paragraph": "The rule is Kotlin's `trim()`: whitespace of every kind at both ends goes, line breaks and no-break spaces included; what stands inside stays. · Where. Each text is trimmed by the record that holds it, when the record is made: the name of a choice in `Choice`; the description of an option in `OptionSpec`; the description of a command or a group in `NodeFacts`. All readers read these records, so all agree. · Why not in one step of the freeze. A handler reads its option by the very key it declared (`context[option]`, `command/context/CommandContext.kt:55`), so the freeze cannot put a trimmed …",
              "hash": "e932e2d043db"
            }
          },
          {
            "text": "The name of a choice has 1 to 100 characters once those spaces are left out, so a blank one is refused for its length.",
            "ref": "plan.md#52-texts-without-the-spaces-around-them",
            "excerpt": {
              "ref": "plan.md#52-texts-without-the-spaces-around-them",
              "heading": "5.2 Texts without the spaces around them",
              "paragraph": "The rule is Kotlin's `trim()`: whitespace of every kind at both ends goes, line breaks and no-break spaces included; what stands inside stays. · Where. Each text is trimmed by the record that holds it, when the record is made: the name of a choice in `Choice`; the description of an option in `OptionSpec`; the description of a command or a group in `NodeFacts`. All readers read these records, so all agree. · Why not in one step of the freeze. A handler reads its option by the very key it declared (`context[option]`, `command/context/CommandContext.kt:55`), so the freeze cannot put a trimmed …",
              "hash": "e932e2d043db"
            }
          },
          {
            "text": "Two choices of one name in any ASCII case are reported, because a typed name is matched that way.",
            "ref": "plan.md#57-the-options-of-a-command",
            "excerpt": {
              "ref": "plan.md#57-the-options-of-a-command",
              "heading": "5.7 The options of a command",
              "paragraph": "How many, and which first. At most 25. An option is required when a person has to give it: neither optional, nor with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are typed. · Bounds. A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with `NaN` counts as empty, …",
              "hash": "c6eb7e008b01"
            }
          },
          {
            "text": "The text of a choice has 1 to 100 characters, measured as it is written.",
            "ref": "plan.md#57-the-options-of-a-command",
            "excerpt": {
              "ref": "plan.md#57-the-options-of-a-command",
              "heading": "5.7 The options of a command",
              "paragraph": "How many, and which first. At most 25. An option is required when a person has to give it: neither optional, nor with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are typed. · Bounds. A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with `NaN` counts as empty, …",
              "hash": "c6eb7e008b01"
            }
          },
          {
            "text": "A choice whose value its own option would refuse is reported.",
            "ref": "plan.md#57-the-options-of-a-command",
            "excerpt": {
              "ref": "plan.md#57-the-options-of-a-command",
              "heading": "5.7 The options of a command",
              "paragraph": "How many, and which first. At most 25. An option is required when a person has to give it: neither optional, nor with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are typed. · Bounds. A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with `NaN` counts as empty, …",
              "hash": "c6eb7e008b01"
            }
          }
        ],
        "defense": "The factories keep recording without a check, so these three rules are where a faulty option is found, each problem on its command and with the option's name. Each text is trimmed by the record that holds it: a `Choice`, an `OptionSpec` or the facts of a node. The rules, the binding of an argument and the registration all read those records, so they agree on one text. A choice declared with spaces around its name is then found by a typed word, with no change to the binding.",
        "steps": [
          {
            "id": "s1.choice",
            "what": "Keep the name of a choice without the spaces around it.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/Choice.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-commandoptionchoicekt-optionspeckt-and-optionkeykt"
          },
          {
            "id": "s1.option",
            "what": "Keep the description of an option the same way, in a class with a `copy` of its own in place of the data class.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionSpec.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKey.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-commandoptionchoicekt-optionspeckt-and-optionkeykt"
          },
          {
            "id": "s1.tests",
            "what": "Test each record, the tree in both styles and a typed name.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#one-case-more-in-four-landed-classes-s1"
          },
          {
            "id": "s2.options",
            "what": "Add the three rules on options and their choices, over the numbers Discord takes.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordOptionRules.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionValues.kt"
            ],
            "check": "`./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#65-commanddefinitiondiscordoptionruleskt"
          }
        ],
        "tests": [
          "component — `DiscordOptionRulesTest` (new, 15 cases): how many options and in which order, their names and descriptions, their bounds and their choices",
          "component — `ChoiceTest`, `OptionKeyTest` and `OptionBindingTest` (amended, one case more each): the spaces left out, and a typed name that finds its choice",
          "deterministic — `DiscordTextsDeterministicTest` (new, 14 cases, shared): the messages of an option and of a choice, in order"
        ],
        "risks": [
          "The value of a choice of a `textOption` is checked by nothing, because its parser reads text and cannot test a value",
          "A choice beyond Discord's numbers, in an option whose own range is beyond them too, is reported only once the range is right",
          "The text of a choice keeps its spaces, so a person who types it without them finds the choice by its name alone"
        ],
        "source": "plan.md §5.2, §5.4, §5.7, §6.1, §6.5, §6.6, §8.3, §8.4, §9",
        "link": "plan.md#57-the-options-of-a-command"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "A command with more than 25 options is reported with how many it has.",
            "state": "as-planned"
          },
          {
            "text": "Each required option after the first that is not required is reported by its name. The order of the options stays as declared.",
            "state": "as-planned"
          },
          {
            "text": "A length or a range that is empty is reported as one that holds nothing, and as nothing else. A range with `NaN` counts as empty.",
            "state": "as-planned"
          },
          {
            "text": "A length was limited to 0 to 6000 with an end of 1 or more, a range to the numbers Discord takes, and the kinds of a channel to those a server has.",
            "state": "as-planned"
          },
          {
            "text": "An option with more than 25 choices is reported with how many it has.",
            "state": "as-planned"
          },
          {
            "text": "`Choice` was built to trim its name, so a choice declared with spaces around `Red` is found by a typed `Red` or `red`.",
            "state": "as-planned"
          },
          {
            "text": "The length of a choice's name was limited to 1 to 100 characters after the trim. A blank one is reported with a length of 0.",
            "state": "as-planned"
          },
          {
            "text": "A choice with the name of an earlier one, in any ASCII case, is reported with the numbers of both.",
            "state": "as-planned"
          },
          {
            "text": "The text of a choice was limited to 1 to 100 characters as written. It is not measured where a parser reads the value, because Discord is given the name there.",
            "state": "as-planned"
          },
          {
            "text": "A choice whose value its own option would refuse is reported by its number, and the message does not hold the value.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "A comment in `DiscordOptionRules.kt` says why one message serves the ranges of whole numbers and of other numbers.",
            "why": "It says why its line is as it is.",
            "when": "Implementation, stage `s2`",
            "ref": "9018eae",
            "link": "final-implementation.md#the-comments-say-more"
          },
          {
            "what": "A comment in `DiscordOptionRules.kt` says why the value of a choice is not measured where a parser reads it.",
            "why": "It says why its line is as it is.",
            "when": "Document, reconciling the documentation",
            "ref": "f89b3b3",
            "link": "final-implementation.md#the-comments-say-more"
          }
        ]
      }
    },
    {
      "id": "the-projection",
      "group": "Code",
      "name": "The projection from a tree to `CommandData`",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.registration`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing turns a finished tree into what JDA registers. The old library has each command build its own data while it is constructed, from texts a subclass can change, and hands it to JDA unchecked.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTree.kt:23` — the frozen commands, which nothing projects",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKind.kt:44` — Discord's type of an option, ready for the projection",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:123` — the old payload, built in the base's `init`",
          "`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:21` — a child adds its own to its parent's",
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:188` — the payload handed over as it is"
        ],
        "source": "../research/old-archetypes-and-blast-radius.md §3.1",
        "link": "../research/old-archetypes-and-blast-radius.md#definition-and-tree"
      },
      "options": [
        {
          "id": "pure-function-of-a-valid-tree",
          "name": "An internal pure function from a validated tree to JDA's `CommandData`",
          "verdict": "accepted",
          "why": "JDA's data is built only once the tree is known to be valid, so JDA has no fault left to throw at. The bot runtime (#7), in the same module, calls the function.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-registration"
        },
        {
          "id": "payload-in-each-command",
          "name": "The payload built inside each command and open to override, as in the old library",
          "verdict": "declined",
          "why": "It meets JDA's checks one fault at a time while the command is constructed, and the old base reads the subclass's texts before they exist. The registration reads the tree alone.",
          "source": "../research/old-archetypes-and-blast-radius.md §3.1",
          "link": "../research/old-archetypes-and-blast-radius.md#faults"
        },
        {
          "id": "opt-in-to-the-slash-form",
          "name": "A command that opts in to the slash form, as the old `makeInteractible` did",
          "verdict": "declined",
          "why": "Every command answers in both forms, so every command is registered.",
          "source": "../research/old-archetypes-and-blast-radius.md §3.1",
          "link": "../research/old-archetypes-and-blast-radius.md#definition-and-tree"
        },
        {
          "id": "names-in-several-languages",
          "name": "Names in several languages",
          "verdict": "declined",
          "why": "The phase leaves them out. They can be added later.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "children-by-kind",
          "name": "All subcommands in one call and all groups in another",
          "verdict": "declined",
          "why": "JDA would put all of one kind first, and a person sees the order.",
          "link": "plan.md#58-the-projection",
          "source": "plan.md §5.8"
        },
        {
          "id": "slash-data-alone",
          "name": "A projection that returns slash commands alone",
          "verdict": "declined",
          "why": "#127 adds the entries of the menus to the same list, so the function returns `List<CommandData>`.",
          "signature": "List<SlashCommandData>",
          "source": "plan.md §5.8",
          "link": "plan.md#58-the-projection"
        },
        {
          "id": "bounds-beside-choices",
          "name": "The bounds of an option stated beside its choices",
          "verdict": "declined",
          "why": "A person picks one of the choices, and each is inside the bounds. Discord's documentation does not say whether both can stand together.",
          "source": "plan.md §3, §5.10",
          "link": "plan.md#510-an-options-data"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One internal, pure function, `CommandTree.toCommandData()`, turns a tree into JDA's command data.",
            "ref": "plan.md#58-the-projection",
            "excerpt": {
              "ref": "plan.md#58-the-projection",
              "heading": "5.8 The projection",
              "paragraph": "`CommandTree.toCommandData()` gives one slash command for each command or group at the top, in the order of the tree. It returns `List<CommandData>` and not `List<SlashCommandData>`, so that #127 adds its entries to the same list. An empty tree gives an empty list. · It is pure. It reads the tree alone, and each call makes its own data, because JDA's data can be changed by whoever holds it. · A command at the top gets its name, which is the last word of its path, its description, its default permission, its contexts and its installation type, all stated outright and none left to a default of …",
              "hash": "6e9a8ff4d9aa"
            }
          },
          {
            "text": "A command at the top states its permission, its contexts and its installation type outright.",
            "ref": "plan.md#58-the-projection",
            "excerpt": {
              "ref": "plan.md#58-the-projection",
              "heading": "5.8 The projection",
              "paragraph": "`CommandTree.toCommandData()` gives one slash command for each command or group at the top, in the order of the tree. It returns `List<CommandData>` and not `List<SlashCommandData>`, so that #127 adds its entries to the same list. An empty tree gives an empty list. · It is pure. It reads the tree alone, and each call makes its own data, because JDA's data can be changed by whoever holds it. · A command at the top gets its name, which is the last word of its path, its description, its default permission, its contexts and its installation type, all stated outright and none left to a default of …",
              "hash": "6e9a8ff4d9aa"
            }
          },
          {
            "text": "The children of a group are added one at a time, so that a person sees them in the order they were declared in.",
            "ref": "plan.md#58-the-projection",
            "excerpt": {
              "ref": "plan.md#58-the-projection",
              "heading": "5.8 The projection",
              "paragraph": "`CommandTree.toCommandData()` gives one slash command for each command or group at the top, in the order of the tree. It returns `List<CommandData>` and not `List<SlashCommandData>`, so that #127 adds its entries to the same list. An empty tree gives an empty list. · It is pure. It reads the tree alone, and each call makes its own data, because JDA's data can be changed by whoever holds it. · A command at the top gets its name, which is the last word of its path, its description, its default permission, its contexts and its installation type, all stated outright and none left to a default of …",
              "hash": "6e9a8ff4d9aa"
            }
          },
          {
            "text": "The bounds of an option are left out beside its choices, each of which is inside them.",
            "ref": "plan.md#510-an-options-data",
            "excerpt": {
              "ref": "plan.md#510-an-options-data",
              "heading": "5.10 An option's data",
              "paragraph": "What it holds: the type of Discord's (`OptionKind.discordType`), the name, the description, and whether it is required. Defaults are not part of it: Discord has no field for one. · Bounds, where the option declares them and has no choices: the longest length, and the shortest only when it is above 0, because JDA refuses a stated 0, which is also what holds when none is stated; the range of a whole number as whole numbers and of a number as decimals; the kinds of a channel. An empty set of kinds states none, which is every kind. · Beside choices the bounds are left out. A person picks one of …",
              "hash": "f1805e8280e5"
            }
          },
          {
            "text": "An option that a parser reads gives Discord the name of a choice as its text.",
            "ref": "plan.md#510-an-options-data",
            "excerpt": {
              "ref": "plan.md#510-an-options-data",
              "heading": "5.10 An option's data",
              "paragraph": "What it holds: the type of Discord's (`OptionKind.discordType`), the name, the description, and whether it is required. Defaults are not part of it: Discord has no field for one. · Bounds, where the option declares them and has no choices: the longest length, and the shortest only when it is above 0, because JDA refuses a stated 0, which is also what holds when none is stated; the range of a whole number as whole numbers and of a number as decimals; the kinds of a channel. An empty set of kinds states none, which is every kind. · Beside choices the bounds are left out. A person picks one of …",
              "hash": "f1805e8280e5"
            }
          }
        ],
        "defense": "The freeze has refused whatever Discord would, so the projection checks nothing, and an exception of JDA in it would mean that a rule is missing. It reads the tree alone and makes its own data at each call, since whoever holds JDA's data can change it. The order of a group's commands is what a person sees, so it stays as declared.",
        "steps": [
          {
            "id": "s3.projection",
            "what": "Add the projection of a tree: its commands, their children, and an option's type, bounds and choices.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#67-commandregistrationcommandprojectionkt"
          },
          {
            "id": "s3.tests",
            "what": "Test the order of the commands, that each call gives data of its own, and the smoke case of a tree.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/registration/RegistrationGatingTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/registration/Registrations.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#commandprojectiontest-7-cases-s3"
          }
        ],
        "tests": [
          "component — `CommandProjectionTest` (new, 7 cases, shared): the commands in the order of the tree, and data of its own at each call",
          "deterministic — `RegistrationJsonDeterministicTest` (new, 3 cases, shared): options of every kind, and a group's commands and groups in their order",
          "gating — `RegistrationGatingTest` (new, 2 cases, shared): a tree becomes one slash command for each command at the top"
        ],
        "risks": [
          "Nothing calls the projection outside the tests until #7 registers",
          "That an option with choices needs no bounds is assumed: if Discord wants both, the bounds are stated beside the choices",
          "`CommandProjection.kt` has ten functions, so only one more fits under detekt's limit of eleven in one file"
        ],
        "source": "plan.md §3, §5.8, §5.10, §5.16, §6.7, §8.2 to §8.4, §11",
        "link": "plan.md#58-the-projection"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`CommandTree.toCommandData()` was built as one internal function in `CommandProjection.kt`. It reads the tree alone, and each call makes data of its own.",
            "state": "as-planned"
          },
          {
            "text": "The three were set on each command at the top, from the leaves under it, with none left to a default of JDA.",
            "state": "as-planned"
          },
          {
            "text": "Each child of a group was added by a call of its own, so commands and groups keep the order they were declared in.",
            "state": "as-planned"
          },
          {
            "text": "The bounds were added only to an option with no choices. A shortest length of 0 is left out, because JDA does not take it.",
            "state": "as-planned"
          },
          {
            "text": "The value of such a choice was set to its name. A text option gives the text of the choice, a number option its number.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The comments of `CommandProjection.kt` say more than the plan's: why the children of a group are added one at a time, why the bounds are left out beside choices, and why the value of a choice has no other type than a text or a number.",
            "why": "Each says why its line is as it is.",
            "when": "Implementation, stage `s3`",
            "ref": "b9b11c6",
            "link": "final-implementation.md#the-comments-say-more"
          }
        ]
      }
    },
    {
      "id": "permission-and-contexts",
      "group": "Code",
      "name": "The default permission, the contexts and the installation type",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.registration`",
      "gap": {
        "kind": "missing",
        "summary": "Discord is told nothing of who a command is for. A leaf's access and whether it runs in servers alone stand on the leaf, while Discord takes the default permission, the contexts and the installation type on a top-level command only. Nothing derives the one from the other, and the old library states none of the three.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt:45` — the access that holds at a node",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt:89` — whether a leaf runs in servers alone",
          "`../architecture.md:232` — in JDA 6.7.0 the three are set on the top-level command alone"
        ],
        "source": "../architecture.md §2.3",
        "link": "../architecture.md#23-verified-outside-world-facts-the-design-rests-on"
      },
      "options": [
        {
          "id": "weakest-access-under-the-top",
          "name": "All three derived from the leaves under a top-level command, the permission from the weakest access among them",
          "verdict": "accepted",
          "why": "One leaf open to everyone sets no default. Otherwise one leaf for managers sets Manage Server, and else it is Administrator. The context is the server alone when every leaf is server-only or needs a permission, and the bot's direct messages join it otherwise. The installation type is the server's.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-registration"
        },
        {
          "id": "combined-permission-bits",
          "name": "The permission bits of several leaves combined into one default",
          "verdict": "declined",
          "why": "Manage Server and Administrator have no bit in common, and a default with no bit hides a command from managers.",
          "source": "../research/command-access.md §5",
          "link": "../research/command-access.md#5-pitfalls--regrets"
        },
        {
          "id": "discords-side-as-the-decision",
          "name": "Discord's default permission as what decides who may run a command",
          "verdict": "declined",
          "why": "Nothing Discord's client enforces is read when a command runs. Discord's own settings do not reach the typed form, and the bot's decision (#114) holds in every form.",
          "source": "../research/command-access.md §6",
          "link": "../research/command-access.md#discords-side"
        },
        {
          "id": "installed-for-a-person",
          "name": "Commands installed for a person",
          "verdict": "declined",
          "why": "The parent design leaves them out of `1.0.0`.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The default permission of a command at the top is that of the least strict leaf under it.",
            "ref": "plan.md#59-who-sees-a-command-and-where",
            "excerpt": {
              "ref": "plan.md#59-who-sees-a-command-and-where",
              "heading": "5.9 Who sees a command, and where",
              "paragraph": "The default permission follows from the least strict level under the command at the top, over all its leaves, each with its access as the tree holds it, that is, combined with that of the groups above it:",
              "hash": "0a724d2f8e38"
            }
          },
          {
            "text": "Two permissions are never combined in one default.",
            "ref": "plan.md#59-who-sees-a-command-and-where",
            "excerpt": {
              "ref": "plan.md#59-who-sees-a-command-and-where",
              "heading": "5.9 Who sees a command, and where",
              "paragraph": "The default permission follows from the least strict level under the command at the top, over all its leaves, each with its access as the tree holds it, that is, combined with that of the groups above it:",
              "hash": "0a724d2f8e38"
            }
          },
          {
            "text": "A lock changes nothing of who a command is shown to.",
            "ref": "plan.md#59-who-sees-a-command-and-where",
            "excerpt": {
              "ref": "plan.md#59-who-sees-a-command-and-where",
              "heading": "5.9 Who sees a command, and where",
              "paragraph": "The default permission follows from the least strict level under the command at the top, over all its leaves, each with its access as the tree holds it, that is, combined with that of the groups above it:",
              "hash": "0a724d2f8e38"
            }
          },
          {
            "text": "A command stands in servers alone when every leaf under it is server-only or needs a level, and in direct messages with the bot too otherwise.",
            "ref": "plan.md#59-who-sees-a-command-and-where",
            "excerpt": {
              "ref": "plan.md#59-who-sees-a-command-and-where",
              "heading": "5.9 Who sees a command, and where",
              "paragraph": "The default permission follows from the least strict level under the command at the top, over all its leaves, each with its access as the tree holds it, that is, combined with that of the groups above it:",
              "hash": "0a724d2f8e38"
            }
          },
          {
            "text": "Every command is installed in servers.",
            "ref": "plan.md#59-who-sees-a-command-and-where",
            "excerpt": {
              "ref": "plan.md#59-who-sees-a-command-and-where",
              "heading": "5.9 Who sees a command, and where",
              "paragraph": "The default permission follows from the least strict level under the command at the top, over all its leaves, each with its access as the tree holds it, that is, combined with that of the groups above it:",
              "hash": "0a724d2f8e38"
            }
          }
        ],
        "defense": "Discord takes all three on the command at the top alone, so one value has to stand for every leaf under it, and the least strict leaf decides it. Whoever may run one leaf sees the command. A level is one of a server, so a command whose every leaf needs one has no use in a direct message. What Discord shows decides nothing when a command runs.",
        "steps": [
          {
            "id": "s3.projection",
            "what": "Derive the default permission and the contexts from the leaves under a command, and state the installation type.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#67-commandregistrationcommandprojectionkt"
          },
          {
            "id": "s3.tests",
            "what": "Test the permission, the contexts and the installation type over mixed groups.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#commandprojectiontest-7-cases-s3"
          }
        ],
        "tests": [
          "component — `CommandProjectionTest` (new, 7 cases, shared): the least strict leaf, the level of a group, a lock, the contexts and the installation type",
          "deterministic — `RegistrationJsonDeterministicTest` (new, 3 cases, shared): the contexts and the default permission of each access"
        ],
        "risks": [
          "Whoever may run the least strict leaf of a command is shown the stricter ones beside it",
          "A command with one leaf that everyone may run anywhere shows its server-only leaves in direct messages too, where #120 refuses them"
        ],
        "source": "plan.md §5.9, §6.7, §8.3, §8.4, §9",
        "link": "plan.md#59-who-sees-a-command-and-where"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The lowest level among the leaves was taken: none for everyone, Manage Server for a manager and Administrator for an administrator.",
            "state": "as-planned"
          },
          {
            "text": "Each default was given one permission at most.",
            "state": "as-planned"
          },
          {
            "text": "The projection was built to read the level alone. One test case holds that a lock leaves the default as it was.",
            "state": "as-planned"
          },
          {
            "text": "The contexts were derived from all the leaves. One leaf that everyone may run anywhere opens the whole command to direct messages.",
            "state": "as-planned"
          },
          {
            "text": "The server was set as the one installation type of every command.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The smoke test of the registration, in `RegistrationGatingTest`, also checks that a group for managers is shown to those with Manage Server and stands in servers alone.",
            "why": "The planned case states a level and never looks at it.",
            "when": "Correction, answering Quality Review 1",
            "ref": "bfa2161"
          }
        ]
      }
    },
    {
      "id": "rules-tests",
      "group": "Tests",
      "name": "The tests of Discord's rules",
      "system": "command-model",
      "where": "`bottools-core` tests, the component set",
      "gap": {
        "kind": "missing",
        "summary": "No test holds a definition to Discord's rules, since there are none. The phase is done only once the validator passes as a pure function, and unit 2 covered the model's rules alone.",
        "evidence": [
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt` — the tests of the model's own rules",
          "`../architecture.md:1969` — the criterion, met by unit 2 for the model's rules and by this unit for Discord's"
        ],
        "source": "../architecture.md §13.3",
        "link": "../architecture.md#133-which-unit-meets-which-criterion"
      },
      "options": [
        {
          "id": "rules-as-pure-functions",
          "name": "Component tests of the rules as pure functions, with no test double",
          "verdict": "accepted",
          "why": "A rule is a function over the expanded description that returns what breaks it, so a test needs no Discord and no JDA.",
          "source": "../architecture.md §13.2",
          "link": "../architecture.md#132-the-contracts-between-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Component tests tell which commands, or how many problems, are reported.",
            "ref": "plan.md#83-component-set",
            "excerpt": {
              "ref": "plan.md#83-component-set",
              "heading": "8.3 Component set",
              "paragraph": "",
              "hash": "6a0f0a60d01e"
            }
          },
          {
            "text": "Deterministic tests hold every message word for word, and the order of the reports.",
            "ref": "plan.md#84-deterministic-set",
            "excerpt": {
              "ref": "plan.md#84-deterministic-set",
              "heading": "8.4 Deterministic set",
              "paragraph": "",
              "hash": "122b839179b7"
            }
          },
          {
            "text": "An integration test gives JDA every character that the rules take in a name.",
            "ref": "plan.md#85-integration-set",
            "excerpt": {
              "ref": "plan.md#85-integration-set",
              "heading": "8.5 Integration set",
              "paragraph": "`integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt` (s3, 2 cases), against the JDA on the classpath. KDoc: \"Integration tests - Discord's rules against the JDA on the classpath.\" It goes on to say that JDA throws at the first thing it refuses, so whatever the rules take has to pass it.",
              "hash": "6f2b63bc5591"
            }
          },
          {
            "text": "A second integration test gives JDA a definition that stands at every limit.",
            "ref": "plan.md#85-integration-set",
            "excerpt": {
              "ref": "plan.md#85-integration-set",
              "heading": "8.5 Integration set",
              "paragraph": "`integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt` (s3, 2 cases), against the JDA on the classpath. KDoc: \"Integration tests - Discord's rules against the JDA on the classpath.\" It goes on to say that JDA throws at the first thing it refuses, so whatever the rules take has to pass it.",
              "hash": "6f2b63bc5591"
            }
          }
        ],
        "defense": "The rules are functions over a definition, so the component and the deterministic tests need no Discord and no double. The integration tests hold the rules against the JDA on the classpath, which throws at the first thing it refuses: whatever the rules take has to pass it, and a later JDA that refuses more fails them. In a copy of the repository the plan's design passed its tests, and each of 35 faulty changes to it failed one test or more.",
        "steps": [
          {
            "id": "s2.tests",
            "what": "Test what is reported, every message and their order, with two helpers moved into the shared support.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordRulesTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordOptionRulesTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/definition/Definitions.kt"
            ],
            "check": "`./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#83-component-set"
          },
          {
            "id": "s3.tests",
            "what": "Give JDA every character that the rules take in a name, and a definition that stands at every limit.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#85-integration-set"
          }
        ],
        "tests": [
          "component — `DiscordRulesTest` (new, 8 cases) and `DiscordOptionRulesTest` (new, 15 cases)",
          "component — `DefinitionRulesTest` (amended, one case changed): of two names that differ in case, the one in upper case is refused",
          "deterministic — `DiscordTextsDeterministicTest` (new, 14 cases)",
          "integration — `DiscordRulesJdaIntegrationTest` (new, 2 cases)"
        ],
        "risks": [
          "The tests show what JDA takes. That Discord takes it too is shown by #7 first"
        ],
        "source": "plan.md §2.3, §6, §8.1, §8.3 to §8.5, §8.7, §9",
        "link": "plan.md#83-component-set"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`DiscordRulesTest` was written with 9 cases on commands and groups, one more than planned, and `DiscordOptionRulesTest` with 15 on options and choices. One case of `DefinitionRulesTest` now expects an upper-case name to be refused.",
            "state": "amended"
          },
          {
            "text": "`DiscordTextsDeterministicTest` was written with 14 cases, which hold the messages and their order.",
            "state": "as-planned"
          },
          {
            "text": "`DiscordRulesJdaIntegrationTest` was given each code point that the rules take, more than 100,000, and JDA keeps each as the name of a command.",
            "state": "as-planned"
          },
          {
            "text": "Its second case was given a tree of 100 commands with names, texts, options, choices and bounds at their limits, some of the texts in characters outside Unicode's basic plane. JDA takes all of it.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "`DiscordRulesTest` has 9 cases, not 8, so `bottools-core` runs 1077 tests and not 1076. The one more holds the limit of 8,000 characters for choices that a parser reads and for a choice of a number option.",
            "why": "The planned case counts the choices of a text and of a whole number alone.",
            "when": "Correction, answering Quality Review 1",
            "ref": "bfa2161"
          },
          {
            "what": "In the case of `DiscordRulesJdaIntegrationTest` at every limit, a command's name and description, and the name and value of a choice, are made of characters outside Unicode's basic plane. Another of the 25 choices has a single space as its value.",
            "why": "The planned texts hold no such character.",
            "when": "Correction, answering Quality Review 1",
            "ref": "bfa2161"
          }
        ]
      }
    },
    {
      "id": "json-comparison",
      "group": "Tests",
      "name": "The comparison with JDA's JSON",
      "system": "command-model",
      "where": "`bottools-core` tests, the deterministic set · `bottools-core/src/test/resources/`",
      "gap": {
        "kind": "missing",
        "summary": "No expected registration exists, and comparing texts would not hold one. JDA writes the keys of its command JSON in no stable order. How the comparison behaves after a round trip through JDA rests on reading its sources: nothing was run.",
        "evidence": [
          "`../architecture.md:1972` — the criterion, met first by this unit",
          "`../architecture.md:246` — no stable key order, and JDA reads its own JSON back with its defaults",
          "`../architecture.md:274` — the assumption, which this unit's test settles"
        ],
        "source": "../research/testing-without-discord.md F1, F2",
        "link": "../research/testing-without-discord.md#f1-jdas-command-json-has-no-stable-key-order-and-its-pretty-form-sorts-keys"
      },
      "options": [
        {
          "id": "round-trip-through-jda",
          "name": "Hand-reviewed JSON files, compared after a round trip through JDA",
          "verdict": "accepted",
          "why": "The expected file is parsed with `Commands.fromList` and both sides are rendered by the same code, keyed by command type and name. The order of keys and of commands stops mattering. The order of options and of choices, which a person sees, still counts.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-registration"
        },
        {
          "id": "json-compared-as-text",
          "name": "The JSON compared as text",
          "verdict": "declined",
          "why": "It depends on the order of keys and on line endings, so it would fail on a change Discord does not see.",
          "source": "../research/testing-without-discord.md §5",
          "link": "../research/testing-without-discord.md#5-pitfalls--regrets"
        },
        {
          "id": "fields-left-to-jdas-defaults",
          "name": "Expected files that leave the contexts, the installation type or the default permission to JDA's defaults",
          "verdict": "declined",
          "why": "A field left out moves on both sides when JDA changes its default, so the files state all three.",
          "source": "../research/testing-without-discord.md §6",
          "link": "../research/testing-without-discord.md#the-registration-comparison"
        },
        {
          "id": "files-rewritten-by-a-flag",
          "name": "Expected files that a flag of the build rewrites",
          "verdict": "declined",
          "why": "It turns a regression into an accepted change, and a handful of files reviewed by hand does not need it.",
          "source": "../research/testing-without-discord.md §5",
          "link": "../research/testing-without-discord.md#5-pitfalls--regrets"
        },
        {
          "id": "structures-with-numbers-normalised",
          "name": "The two sides compared as structures, with numbers normalised",
          "verdict": "deferred",
          "why": "It takes over if the round trip does not behave as JDA's sources read.",
          "source": "../architecture.md §3",
          "link": "../architecture.md#3-assumptions"
        },
        {
          "id": "one-comparison-without-guards",
          "name": "The round trip alone, with no guard on what a file holds",
          "verdict": "declined",
          "why": "It hides a mistake in a file: JDA fills in what a file leaves out, drops a key it does not know, and a map holds one of two commands of one name.",
          "source": "plan.md §5.11",
          "link": "plan.md#511-the-expected-files-and-the-comparison"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The registration is compared with three expected files after both sides have passed through JDA.",
            "ref": "plan.md#511-the-expected-files-and-the-comparison",
            "excerpt": {
              "ref": "plan.md#511-the-expected-files-and-the-comparison",
              "heading": "5.11 The expected files and the comparison",
              "paragraph": "Three files under `bottools-core/src/test/resources/registration/`, a folder this unit makes: `options.json`, `groups.json` and `access.json`. Each is a JSON array of commands, written by hand from Discord's documentation. No build file changes: Gradle takes the folder by its name. What each holds is in §8.4. · The comparison. The file is parsed and read by `Commands.fromList`. Both sides are written by `toData().toPrettyString()` and compared as maps, keyed by the command's type and name. So the order of keys and of commands does not count, and that of options, of choices and of the commands …",
              "hash": "56c3d7206ceb"
            }
          },
          {
            "text": "The expected files are written by hand from Discord's documentation.",
            "ref": "plan.md#511-the-expected-files-and-the-comparison",
            "excerpt": {
              "ref": "plan.md#511-the-expected-files-and-the-comparison",
              "heading": "5.11 The expected files and the comparison",
              "paragraph": "Three files under `bottools-core/src/test/resources/registration/`, a folder this unit makes: `options.json`, `groups.json` and `access.json`. Each is a JSON array of commands, written by hand from Discord's documentation. No build file changes: Gradle takes the folder by its name. What each holds is in §8.4. · The comparison. The file is parsed and read by `Commands.fromList`. Both sides are written by `toData().toPrettyString()` and compared as maps, keyed by the command's type and name. So the order of keys and of commands does not count, and that of options, of choices and of the commands …",
              "hash": "56c3d7206ceb"
            }
          },
          {
            "text": "Each command of a file has to state its contexts, its installation types and its default permission.",
            "ref": "plan.md#511-the-expected-files-and-the-comparison",
            "excerpt": {
              "ref": "plan.md#511-the-expected-files-and-the-comparison",
              "heading": "5.11 The expected files and the comparison",
              "paragraph": "Three files under `bottools-core/src/test/resources/registration/`, a folder this unit makes: `options.json`, `groups.json` and `access.json`. Each is a JSON array of commands, written by hand from Discord's documentation. No build file changes: Gradle takes the folder by its name. What each holds is in §8.4. · The comparison. The file is parsed and read by `Commands.fromList`. Both sides are written by `toData().toPrettyString()` and compared as maps, keyed by the command's type and name. So the order of keys and of commands does not count, and that of options, of choices and of the commands …",
              "hash": "56c3d7206ceb"
            }
          },
          {
            "text": "A key that JDA does not write fails the test, because JDA would drop it silently.",
            "ref": "plan.md#511-the-expected-files-and-the-comparison",
            "excerpt": {
              "ref": "plan.md#511-the-expected-files-and-the-comparison",
              "heading": "5.11 The expected files and the comparison",
              "paragraph": "Three files under `bottools-core/src/test/resources/registration/`, a folder this unit makes: `options.json`, `groups.json` and `access.json`. Each is a JSON array of commands, written by hand from Discord's documentation. No build file changes: Gradle takes the folder by its name. What each holds is in §8.4. · The comparison. The file is parsed and read by `Commands.fromList`. Both sides are written by `toData().toPrettyString()` and compared as maps, keyed by the command's type and name. So the order of keys and of commands does not count, and that of options, of choices and of the commands …",
              "hash": "56c3d7206ceb"
            }
          },
          {
            "text": "No comparison as structures is needed: the round trip holds once a bound or a choice of a number option is written with a decimal point.",
            "ref": "plan.md#511-the-expected-files-and-the-comparison",
            "excerpt": {
              "ref": "plan.md#511-the-expected-files-and-the-comparison",
              "heading": "5.11 The expected files and the comparison",
              "paragraph": "Three files under `bottools-core/src/test/resources/registration/`, a folder this unit makes: `options.json`, `groups.json` and `access.json`. Each is a JSON array of commands, written by hand from Discord's documentation. No build file changes: Gradle takes the folder by its name. What each holds is in §8.4. · The comparison. The file is parsed and read by `Commands.fromList`. Both sides are written by `toData().toPrettyString()` and compared as maps, keyed by the command's type and name. So the order of keys and of commands does not count, and that of options, of choices and of the commands …",
              "hash": "56c3d7206ceb"
            }
          }
        ],
        "defense": "Both sides are written by the same code of JDA, so the order of keys and of commands does not count, and that of options, of choices and of a group's commands does. Three guards keep the round trip from hiding a mistake in a file: the three keys that every command states, no key that JDA does not write, and no command twice. The plan ran the round trip and it holds, so the comparison as structures, left open until then, is not needed.",
        "steps": [
          {
            "id": "s3.files",
            "what": "Write the three expected files by hand, from Discord's documentation.",
            "files": [
              "bottools-core/src/test/resources/registration/options.json",
              "bottools-core/src/test/resources/registration/groups.json",
              "bottools-core/src/test/resources/registration/access.json"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#511-the-expected-files-and-the-comparison"
          },
          {
            "id": "s3.tests",
            "what": "Compare each file with the registration of its tree, behind the three guards.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/registration/Registrations.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#registrationjsondeterministictest-3-cases-s3"
          }
        ],
        "tests": [
          "deterministic — `RegistrationJsonDeterministicTest` (new, 3 cases): options of every kind, the commands and groups of a group, and the contexts and permission of each access"
        ],
        "risks": [
          "A bound or a choice of a number option has to be written with a decimal point in a file, or the comparison fails",
          "The files hold what Discord documents, and nothing is sent to Discord until #7"
        ],
        "source": "plan.md §2.2, §2.3, §5.11, §8.1, §8.4",
        "link": "plan.md#511-the-expected-files-and-the-comparison"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`RegistrationJsonDeterministicTest` was written with a case for each of `options.json`, `groups.json` and `access.json`. Both sides are read as what JDA would send.",
            "state": "as-planned"
          },
          {
            "text": "The three files were written by hand, and the contributing guide now asks for it.",
            "state": "as-planned"
          },
          {
            "text": "A command of a file that leaves out one of the three was made to fail the test, before the comparison.",
            "state": "as-planned"
          },
          {
            "text": "Each key of a file, at any depth, was held to what JDA writes at that place. Two commands of one type and name in a file fail too.",
            "state": "as-planned"
          },
          {
            "text": "The two sides were compared as JDA's own text, with no step that makes numbers alike. The bounds and choices of number options stand with a decimal point in the file.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "both-styles",
      "group": "Tests",
      "name": "The registration in the table of both styles",
      "system": "command-model",
      "where": "`bottools-core` tests: `DefinitionStylesTest`",
      "gap": {
        "kind": "missing",
        "summary": "The table that writes each feature both ways compares the nodes and the handlers, and not what is registered. The registration joins it with this unit.",
        "evidence": [
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt:228` — the comparison, over what the nodes show",
          "`../112-command-classes/consequences.md:134` — unit 3 leaves the registration to this unit",
          "`../architecture.md:792` — one table compares the fields, the registration and the help page"
        ],
        "source": "../architecture.md §7.3",
        "link": "../architecture.md#73-the-open-command-classes"
      },
      "options": [
        {
          "id": "registration-in-the-table",
          "name": "The registration of both styles compared in the same table",
          "verdict": "accepted",
          "why": "A command registers the same however it is written. The help page joins with #123.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-the-open-command-classes"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The tests of both styles compare what each style registers, beside what its nodes show.",
            "ref": "plan.md#512-both-styles-registered-alike",
            "excerpt": {
              "ref": "plan.md#512-both-styles-registered-alike",
              "heading": "5.12 Both styles registered alike",
              "paragraph": "The helper of `DefinitionStylesTest` that compares the nodes of both styles also compares what each style registers. It is renamed from `assertSameNodes` to `assertSameInBoth`, and every feature in the table gains the comparison with no case more. · One control more, `the comparison sees every part of a registration`, shows that it can fail: a tree that differs in the name, the description, the level, an option, being server-only, or the order of a group's commands gives another registration. · The help text, the visibility and the acknowledgement of a command are not registered, so the …",
              "hash": "99155fb57d1d"
            }
          },
          {
            "text": "One case more shows that the comparison can fail for each part of a registration.",
            "ref": "plan.md#512-both-styles-registered-alike",
            "excerpt": {
              "ref": "plan.md#512-both-styles-registered-alike",
              "heading": "5.12 Both styles registered alike",
              "paragraph": "The helper of `DefinitionStylesTest` that compares the nodes of both styles also compares what each style registers. It is renamed from `assertSameNodes` to `assertSameInBoth`, and every feature in the table gains the comparison with no case more. · One control more, `the comparison sees every part of a registration`, shows that it can fail: a tree that differs in the name, the description, the level, an option, being server-only, or the order of a group's commands gives another registration. · The help text, the visibility and the acknowledgement of a command are not registered, so the …",
              "hash": "99155fb57d1d"
            }
          }
        ],
        "defense": "The one helper that compares the nodes of both styles compares their registration too, so all seven features in the table gain it with no case more, and so does each feature that a later unit adds. The control shows that a difference in the name, the description, the level, an option, being server-only or the order of a group's commands is seen.",
        "steps": [
          {
            "id": "s4.table",
            "what": "Compare what each style registers in the helper of the table, which becomes `assertSameInBoth`.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#definitionstylestest-s4"
          },
          {
            "id": "s4.control",
            "what": "Add the case that sees every part of a registration.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#definitionstylestest-s4"
          }
        ],
        "tests": [
          "component — `DefinitionStylesTest` (amended, one case more): seven features compared by their registration too, and the control"
        ],
        "risks": [
          "The help text, the visibility and the acknowledgement are not registered, so the nodes alone show a difference in them"
        ],
        "source": "plan.md §5.12, §8.3",
        "link": "plan.md#512-both-styles-registered-alike"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The helper of `DefinitionStylesTest` became `assertSameInBoth`, which also compares what each style would send to Discord. Its seven cases took the comparison, and the two styles are alike in each.",
            "state": "as-planned"
          },
          {
            "text": "A control was added in which another name, description, level, option, place of use or order of a group's commands gives another registration.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The comment on the class `Leaf` of `DefinitionStylesTest` says that it is the class form of the command that `plainLeaf` declares in a block.",
            "why": "It says what the class stands for.",
            "when": "Document, reconciling the documentation",
            "ref": "f89b3b3",
            "link": "final-implementation.md#the-comments-say-more"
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
        "summary": "Neither file says that a definition is held to Discord's rules, or that a tree has a registration. Every unit updates both for what it adds.",
        "evidence": [
          "`README.md:36` — the definitions, and the failure with every problem found",
          "`CHANGELOG.md:129` — the unreleased entry on the definitions, which names the model's own rules",
          "`../architecture.md:1904` — every unit updates both files"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "readme-changelog-updated",
          "name": "`README.md` and `CHANGELOG.md` updated for Discord's rules and the registration",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README says that nothing registers or runs a command yet.",
            "ref": "plan.md#68-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#68-readme-changelog-and-contributing",
              "heading": "6.8 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "`README.md:32`: \"Commands can be declared and checked, and nothing runs them yet.\" becomes:",
              "hash": "2995ff07fb45"
            }
          },
          {
            "text": "The README says that a `CommandDefinitionFailure` also holds what Discord itself would refuse.",
            "ref": "plan.md#68-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#68-readme-changelog-and-contributing",
              "heading": "6.8 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "`README.md:32`: \"Commands can be declared and checked, and nothing runs them yet.\" becomes:",
              "hash": "2995ff07fb45"
            }
          },
          {
            "text": "The changelog lists Discord's rules as the third part of the command model.",
            "ref": "plan.md#68-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#68-readme-changelog-and-contributing",
              "heading": "6.8 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "`README.md:32`: \"Commands can be declared and checked, and nothing runs them yet.\" becomes:",
              "hash": "2995ff07fb45"
            }
          },
          {
            "text": "CONTRIBUTING says how an expected registration file is written.",
            "ref": "plan.md#68-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#68-readme-changelog-and-contributing",
              "heading": "6.8 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "`README.md:32`: \"Commands can be declared and checked, and nothing runs them yet.\" becomes:",
              "hash": "2995ff07fb45"
            }
          }
        ],
        "defense": "`build` refuses more than it did, so the two files that say what `bottools-core` offers say what it refuses, and that nothing reaches Discord yet. The contributing guide joins them, because the later units add to the expected files and have to write them the same way.",
        "steps": [
          {
            "id": "s2.freeze",
            "what": "Write what a definition is held to into the KDoc of `CommandTreeBuilder.build`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTreeBuilder.kt"
            ],
            "check": "`./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "id": "s3.contributing",
            "what": "Say in the contributing guide how an expected registration file is written.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#68-readme-changelog-and-contributing"
          },
          {
            "id": "documents",
            "what": "Bring the README and the changelog to the text the plan gives, once the last stage is done.",
            "files": [
              "README.md",
              "CHANGELOG.md"
            ],
            "check": "read against the plan's text and the code as built",
            "link": "plan.md#68-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [
          "The later units change the same three files, so each lands on top of the one before it",
          "How the documents read is not tested"
        ],
        "source": "plan.md §5.14, §6.8, §7, §11",
        "link": "plan.md#68-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The README was changed to say that nothing registers or runs a command yet.",
            "state": "as-planned"
          },
          {
            "text": "The README was given the words \"what Discord itself would refuse included\" after the problems that a `CommandDefinitionFailure` holds.",
            "state": "as-planned"
          },
          {
            "text": "One entry was added under Unreleased. It names Discord's rules as the third part of the command model, lists what `build` refuses, and says that nothing sends the registration to Discord yet.",
            "state": "as-planned"
          },
          {
            "text": "The contributing guide was given the rule that the expected files are written by hand from Discord's documentation, and what each command in them states.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The changelog differs from the plan's text in two places. It says \"whitespace\" where the plan says \"spaces\", and it says that a length or a range can hold nothing, but not that a kind of channel can.",
            "why": "Tabs, line breaks and no-break spaces are left out too, and a channel option that states no kind is taken.",
            "when": "Document, the README and the changelog",
            "ref": "d32c0a9",
            "link": "final-implementation.md#the-kdoc-says-more"
          },
          {
            "what": "The KDoc of `CommandTreeBuilder.build` states each bound a definition is held to, and that of `CommandTree.toCommandData` says who is shown a command and where. Both say more than the plan's text. What is left out around a text is \"whitespace\" there, and at the texts of a choice, an option and a command, where the plan says \"spaces\".",
            "why": "A consumer reads the API reference without the plan, and finds there every bound that a refused definition can have broken.",
            "when": "Document, reconciling the documentation",
            "ref": "f89b3b3",
            "link": "final-implementation.md#the-kdoc-says-more"
          }
        ]
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "command-model",
      "where": "`bottools-core/api/bottools-core.api` · `gradle.properties`",
      "gap": {
        "kind": "risk",
        "summary": "A declaration that is public by mistake becomes part of the library's surface. The rules and the projection are internal by design, so the design gives the ABI dump no new line, and any line it gains is a question to answer.",
        "evidence": [
          "`../architecture.md:832` — the registration has no stability tier, since all of it is internal",
          "`bottools-core/api/bottools-core.api:196` — `CommandViolation`, public already, which carries Discord's faults too",
          "`gradle.properties:3` — the version, `1.0.0-SNAPSHOT`"
        ],
        "source": "../architecture.md §7.4",
        "link": "../architecture.md#74-registration"
      },
      "options": [
        {
          "id": "internal-and-version-kept",
          "name": "The rules and the projection internal, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "why": "The one caller, the bot runtime (#7), stands in the same module. A unit renews the dump only where it adds a declaration the dump records.",
          "source": "../architecture.md §7.4, §13.1",
          "link": "../architecture.md#74-registration"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The ABI dump stays at 1129 lines, because nothing public is added and no public signature changes.",
            "ref": "plan.md#69-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#69-the-abi-dump-and-the-version",
              "heading": "6.9 The ABI dump and the version",
              "paragraph": "The dump does not change: 1129 lines, and `apiCheck` passes without `apiDump`. The version stays `1.0.0-SNAPSHOT` (`gradle.properties:3`), and nothing is published.",
              "hash": "490ef216b7cd"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`, and nothing is published.",
            "ref": "plan.md#69-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#69-the-abi-dump-and-the-version",
              "heading": "6.9 The ABI dump and the version",
              "paragraph": "The dump does not change: 1129 lines, and `apiCheck` passes without `apiDump`. The version stays `1.0.0-SNAPSHOT` (`gradle.properties:3`), and nothing is published.",
              "hash": "490ef216b7cd"
            }
          }
        ],
        "defense": "The rules and the projection are internal, and the bot runtime calls them from the same module. `Choice` keeps the JVM signatures of its constructor and its `name`, so an unchanged dump shows that no caller has to change. Nothing is published, so the version has no reason to move.",
        "steps": [
          {
            "id": "s5.modules",
            "what": "Check both modules, with `apiCheck` against the unchanged dump.",
            "files": [],
            "check": "`./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#87-what-to-run-r-1025"
          },
          {
            "id": "s5.reference",
            "what": "Check the umbrella's jars and the aggregated API reference with the new package in them.",
            "files": [],
            "check": "`./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar dokkaGeneratePublicationHtml verifyDocsAggregate`",
            "link": "plan.md#87-what-to-run-r-1025"
          }
        ],
        "tests": [],
        "risks": [
          "The dump shows signatures alone: that `build` refuses more, and that three texts read back without the spaces around them, is not in it"
        ],
        "source": "plan.md §5.13, §6.9, §8.7",
        "link": "plan.md#69-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The ABI dump stayed at 1129 lines, and no line of it changed. The rules and the projection are internal, and no public signature changed.",
            "state": "as-planned"
          },
          {
            "text": "The version stayed `1.0.0-SNAPSHOT`, and nothing was published.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "what-builds-on-the-registration",
      "group": "Left for later",
      "name": "What registers, and what later units add to the registration",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command` · the bot runtime",
      "gap": {
        "kind": "missing",
        "summary": "This unit sends nothing to Discord. The projection gives JDA's data for groups and leaves, and what a tree cannot hold yet has no registration: an alias marked for the slash form, a source of suggestions, and the two context menus.",
        "evidence": [
          "`../architecture.md:807` — the call that registers belongs to the bot runtime",
          "`../architecture.md:1545` — the runtime registers, and skips an unchanged registration",
          "`../architecture.md:1972` — the units that add to the expected files"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "with-later-work",
          "name": "Left to the work that brings each: the call that registers (#7), aliases marked for the slash form (#116), a group named after a variable (#124), suggestions and their rule against choices (#126), and the two menus with their rules (#127)",
          "verdict": "accepted",
          "why": "Each adds its own rules to the same pass and its cases to the expected files.",
          "source": "../architecture.md §13.3",
          "link": "../architecture.md#133-which-unit-meets-which-criterion"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The call that registers stays with the bot runtime (#7), which sends what `toCommandData()` gives.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "3a0ad118b0e1"
            }
          },
          {
            "text": "Aliases in the slash form stay with `typed-paths` (#116).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "3a0ad118b0e1"
            }
          },
          {
            "text": "Suggestions, and the rule against choices beside them, stay with `command-suggestions` (#126).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "3a0ad118b0e1"
            }
          },
          {
            "text": "Menu entries stay with `context-menus` (#127).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "3a0ad118b0e1"
            }
          },
          {
            "text": "A menu entry with the name of a slash command stays with #127 too, for which the rule on repeated names and the path table have to change together.",
            "ref": "plan.md#11-interfaces-with-sibling-units",
            "excerpt": {
              "ref": "plan.md#11-interfaces-with-sibling-units",
              "heading": "11. Interfaces with sibling units",
              "paragraph": "Consumed, all landed, as built: what §2.1 lists, from #110 `command-options`, #111 `command-definition` and #112 `command-classes`.",
              "hash": "90391d3be165"
            }
          }
        ],
        "defense": "Each of these needs something the model does not have yet: a runtime that sends, an alias, a source of suggestions or a menu entry. What this change gives them is one list of rules to join, one function that makes the data and one set of expected files to add to. The two places that tell commands apart by path alone, `repeatedNames` and `CommandTree.nodes`, are right while every command at the top is a slash command.",
        "steps": [],
        "tests": [],
        "risks": [
          "With `repeatedNames` alone changed, a menu entry and a slash command of one name would replace each other in the path table, and no violation would say so: #127 changes both together",
          "The first registration, by #7, is what shows whether the assumptions about Discord hold"
        ],
        "source": "plan.md §4, §5.3, §11, §12",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No call that sends the registration was added. #7 makes the first one, and it settles the five assumptions that need an answer from Discord.",
            "state": "as-planned",
            "ref": "consequences.md#5-known-gaps",
            "excerpt": {
              "ref": "consequences.md#5-known-gaps",
              "heading": "5. Known gaps",
              "paragraph": "Nothing is sent to Discord yet. A tree becomes data that JDA takes. That Discord takes it too is shown by #7 first (plan §8.7). · Discord states one permission and one set of contexts for a whole command. So everyone who may run the least strict leaf of a command is shown the stricter ones beside it, and a command with one leaf that everyone may run anywhere shows its server-only leaves in direct messages too (plan §5.9). #120 refuses each where it may not run. · The value of a choice of a `textOption` is checked by nothing, because its parser reads text and cannot test a value. Its name, …",
              "hash": "2bcef1e76cb8"
            }
          },
          {
            "text": "No alias was added to the registration. #116 adds those marked for the slash form, counts them among the commands and holds them to the rules of a name.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "5338e9d180fb"
            }
          },
          {
            "text": "No source of suggestions was added. #126 brings the flag of such an option and the rule on choices beside it.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "5338e9d180fb"
            }
          },
          {
            "text": "No menu entry was added. #127 brings the entries of the two menus, at most 15 of each, and what Discord asks of their names.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "5338e9d180fb"
            }
          },
          {
            "text": "The rule on repeated names and the path table still tell commands apart by path alone. #127 has to change both together, so that a menu entry and a slash command can share a name.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "5338e9d180fb"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "A definition that Discord would refuse no longer gives a tree: `build` reports each fault beside the command model's own. A tree becomes the data that registers its commands, through an internal function that #7 is the first to call. No public signature changes, and the ABI dump stays at 1129 lines. No build file, dependency or CI job changes, nothing is sent to Discord, nothing is published and the version stays `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the stricter definitions reach consumers with its first release, and this change publishes nothing"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "effect": "behaviour",
        "system": "command-model",
        "summary": "A definition that builds today can be refused, and a description and the name of a choice read back without the whitespace around them. No built module defines a command, so none changes. One landed test asserted what is refused now, that `a` and `A` can both be commands.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "The umbrella's sources jar gains the new files. The pages of the changed declarations change in its javadoc jar and, with the next deployment, in the aggregated API reference.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The later units of the command model (#114 to #130)",
        "kind": "system",
        "effect": "additive",
        "system": "command-model",
        "summary": "`typed-paths` (#116), which this unit alone blocks, stops waiting; `command-suggestions` (#126) and `context-menus` (#127) then wait for `jda-adapters` (#121) and `fake-context` (#122) alone. The parser (#117) and the help page (#123) read names of choices and descriptions without the whitespace around them.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "kind": "system",
        "effect": "additive",
        "system": null,
        "summary": "Its registrar sends what `toCommandData()` gives. A definition that Discord would refuse fails before anything is sent.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The online command (#8), the stats framework (#10), the plugins (#11 to #15) and MagicBot",
        "kind": "consumer",
        "effect": "additive",
        "system": null,
        "summary": "They are told of every fault of their commands at once, what Discord would refuse included.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The phase design and the consequences of #110, #111 and #112",
        "kind": "repository",
        "effect": "additive",
        "system": "command-model",
        "summary": "They carry five dated notes: two in the design, on the package of Discord's rules and on the length of a text, and one in each of the others, on the known gap that this change closes.",
        "link": "consequences.md#23-documents-and-boards"
      }
    ],
    "adaptation": [
      {
        "who": "The bot runtime (#7)",
        "need": "required",
        "system": null,
        "summary": "Send the list of `toCommandData()`, and decide when a registration can be skipped and what one in a single server does with contexts and installation types. Its first registration settles the plan's five assumptions about Discord. When it moves JDA, the tests of Discord's rules and of the expected files show what changed, and the limits in the KDoc of `CommandTreeBuilder.build` move with JDA's.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Context menus (#127)",
        "need": "required",
        "system": "command-model",
        "summary": "Change the rule on repeated names (`DefinitionRules.kt:63`) and the path table (`CommandTree.kt:27`) together, so that a menu entry can have the name of a slash command. Hold the names of entries to a pattern of their own, at most 15 of each menu, and add both menus to the expected files.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Typed paths (#116)",
        "need": "required",
        "system": "command-model",
        "summary": "Register an alias marked for the slash form as a command of its own, hold it to the rules of a name, count it among the commands, and add it to the expected files.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Command suggestions (#126)",
        "need": "required",
        "system": "command-model",
        "summary": "Add the rule on choices beside a source of suggestions to Discord's rules, and the flag of such an option to its data and to the expected files.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Setting commands (#124)",
        "need": "required",
        "system": "command-model",
        "summary": "Add a group named after a variable to the expected files.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The dispatcher (#120)",
        "need": "required",
        "system": "command-model",
        "summary": "Refuse in a direct message a leaf that is server-only or needs a level: the contexts of a mixed command let such an invocation through.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The units that change the README, the changelog or the contributing guide",
        "need": "required",
        "system": "command-model",
        "summary": "Land one after the other; this one follows #112.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Consumers of `bottools-core`",
        "need": "none",
        "system": "command-model",
        "summary": "No new dependency and no opt-in, and no signature changes. The artifact has not been released, so no published definition can be refused.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`commandTree`, `CommandTreeBuilder.build`",
        "change": "changed",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The failure now also lists what Discord itself would refuse, after the model's own faults at each place. Its page in the API reference states each bound a definition is held to. The signatures stay.",
        "link": "plan.md#516-error-handling-signature-by-signature"
      },
      {
        "surface": "`Choice.name`, `OptionKey.description`, `CommandNode.description`",
        "change": "changed",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "Each reads back without the whitespace around it, tabs, line breaks and no-break spaces included, so two choices of one value whose names differ in that whitespace alone are equal. The signatures stay.",
        "link": "plan.md#52-texts-without-the-spaces-around-them"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "0771ed0",
        "merge": "f6d7f94",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": false,
          "before": {
            "lines": 1129,
            "classes": 142,
            "members": 703
          },
          "after": {
            "lines": 1129,
            "classes": 142,
            "members": 703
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
    },
    "changes": [
      {
        "entry": "api.1",
        "system": "command-model",
        "what": "What is left out around a description and around the name of a choice is whitespace of every kind: tabs, line breaks and no-break spaces too. The planned consequences said \"spaces\".",
        "why": "The trim behaves so. The documentation in the code, the changelog and the consequences now name it as it is.",
        "when": "Document, reconciling the documentation",
        "ref": "final-implementation.md#the-kdoc-says-more"
      },
      {
        "entry": "api.0",
        "system": "command-model",
        "what": "The API reference of `CommandTreeBuilder.build` states each bound that a definition is held to, more than the plan's text gave.",
        "why": "A consumer reads it without the plan, and finds there every bound that a refused definition can have broken.",
        "when": "Document, reconciling the documentation",
        "ref": "final-implementation.md#the-kdoc-says-more"
      },
      {
        "entry": "adaptation.0",
        "system": "command-model",
        "what": "Whoever moves JDA also moves the limits that the KDoc of `CommandTreeBuilder.build` states.",
        "why": "The rules take most of their limits from JDA's constants, and the KDoc states the same numbers in words.",
        "when": "Document, reconciling the consequences",
        "ref": "consequences.md#6-follow-ups"
      },
      {
        "system": "command-model",
        "what": "`bottools-core` gains 57 test cases, not 56.",
        "why": "One case was added in answer to Quality Review 1. It holds the limit of 8,000 characters for the choices that a parser reads and for those of a number option.",
        "when": "Correction, answering Quality Review 1",
        "ref": "final-implementation.md#the-tests-hold-more-than-the-plan-lists"
      }
    ]
  },
  "tests": {
    "updated": "2026-12-31T04:20:44Z",
    "added": [
      {
        "class": "com.spartanlabs.testing.deterministic.bottools.command.definition.DiscordTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt",
        "tests": 14,
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "command-rules",
          "option-rules",
          "rules-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.command.definition.DiscordRulesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordRulesTest.kt",
        "tests": 9,
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-31T04:20:44Z"
        },
        "rows": [
          "command-rules",
          "rules-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.command.definition.DiscordOptionRulesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordOptionRulesTest.kt",
        "tests": 15,
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "option-rules",
          "rules-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.deterministic.bottools.command.registration.RegistrationJsonDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt",
        "tests": 3,
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "the-projection",
          "permission-and-contexts",
          "json-comparison"
        ]
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.command.registration.CommandProjectionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt",
        "tests": 7,
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "the-projection",
          "permission-and-contexts"
        ]
      },
      {
        "class": "com.spartanlabs.testing.integration.bottools.command.definition.DiscordRulesJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt",
        "tests": 2,
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-31T04:20:44Z"
        },
        "rows": [
          "rules-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.bottools.command.registration.RegistrationGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/registration/RegistrationGatingTest.kt",
        "tests": 2,
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-31T04:20:44Z"
        },
        "rows": [
          "command-rules",
          "the-projection",
          "permission-and-contexts"
        ]
      }
    ],
    "amended": [
      {
        "class": "com.spartanlabs.testing.component.bottools.command.option.ChoiceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt",
        "tests": 4,
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "option-rules"
        ]
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.command.option.OptionKeyTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt",
        "tests": 11,
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "option-rules"
        ]
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.command.option.OptionBindingTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt",
        "tests": 11,
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "option-rules"
        ]
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.command.definition.CommandTreeTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt",
        "tests": 5,
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "command-rules"
        ]
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.command.definition.DefinitionRulesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt",
        "tests": 16,
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "command-rules",
          "rules-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.component.bottools.command.definition.DefinitionStylesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt",
        "tests": 11,
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T04:19:55Z"
        },
        "rows": [
          "both-styles"
        ]
      }
    ],
    "relevant": []
  },
  "roadmap": {
    "issue": 5,
    "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
    "asOf": "2026-12-30",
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
      "issue": 7,
      "note": "the first registration with Discord, which settles the plan's assumptions; and, when JDA moves, the tests of Discord's rules and of the expected files run again, with the limits in the KDoc of `CommandTreeBuilder.build`"
    },
    {
      "issue": 127,
      "note": "names that are unique for their type alone, in the rule on repeated names and in the path table together"
    },
    {
      "issue": 116,
      "note": "aliases marked for the slash form"
    },
    {
      "issue": 126,
      "note": "suggestions, and the rule against choices beside them"
    },
    {
      "issue": 124,
      "note": "a group named after a variable in the expected files"
    },
    {
      "name": "The age restriction of a command, and names and descriptions in several languages",
      "note": "the change that needs each; no issue holds them"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The resolved open point on a menu entry with the name of a slash command, and its entry in the trail, read as linked to a `plan.md` that was not in the tree. `plan.md` is there now, and both link the section that holds the decision, §11 on the interfaces with sibling units.",
        "when": "2026-12-31"
      },
      {
        "what": "Twelve reports of finished substages, of the stages \"Texts without the spaces around them\", \"Discord's rules\" and \"The registration data\", arrived between 2 and 13 minutes late and were recorded at their arrival, 04:05:09 to 04:05:12 and 04:07:18 to 04:07:19 UTC. They now stand at the times the reports gave: in the first stage choice, option and node at 03:52:57 and tests at 03:54:33, in the second texts, nodes, options and freeze at 03:57:25 and tests at 04:00:02, in the third projection, files and contributing at 04:04:34 UTC. The reports were applied again at their own times to a copy of the record without them, which changed these twelve times and nothing else.",
        "when": "2026-12-31"
      },
      {
        "what": "The entry on context menus (#127), under who has to adapt, gave line 59 of `DefinitionRules.kt` for the rule on repeated names. That was its line before this change. The rule stands at line 63 now, as `consequences.md` says.",
        "when": "2026-12-31"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "110": "../110-command-options/dashboard.html",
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
