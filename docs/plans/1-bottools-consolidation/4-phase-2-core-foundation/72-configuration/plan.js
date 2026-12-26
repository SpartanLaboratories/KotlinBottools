/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 72,
  "slug": "72-configuration",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration",
  "kind": "issue",
  "title": "Configuration",
  "issueTitle": "Phase 2 · 9 — Configuration reader, Secret and BotConfig",
  "function": "The earlier bot reads its token from a `key.txt` file and checks nothing before it logs in. This run adds the `com.spartanlabs.bottools.config` package to `bottools-core`. `BotConfig.load` reads a bot's start-up configuration from the environment and an optional properties file, under a prefix the application chooses, and returns every problem in one `Result`. `Secret` holds the token and never prints it. The reader beneath is public and Experimental, so an application reads its own keys in the same pass. A mistyped key is logged as a warning, through the first two events of core's own catalogue. The bot runtime (#7) starts from `BotConfig`. Unit 9 of #4, the last of the phase, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-25T16:39:04Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-72-configuration",
  "baseline": {
    "ref": "main",
    "sha": "29de98e2d7ac7ab9bfe9e753ead0417dcbd087ef",
    "date": "2026-12-25"
  },
  "asBuilt": {
    "sha": "9af37daa20231e69b41b8e7ef01e8dfc0a0eaeee",
    "merge": "9af37daa20231e69b41b8e7ef01e8dfc0a0eaeee",
    "pr": 93,
    "date": "2026-12-25",
    "at": "2026-12-25T20:43:57Z",
    "footprint": {
      "computed": {
        "base": "29de98e",
        "merge": "9af37da",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 90,
        "add": 55318,
        "del": 6285,
        "byKind": {
          "code": {
            "files": 24,
            "add": 1875,
            "del": 0
          },
          "tests": {
            "files": 17,
            "add": 2185,
            "del": 0
          },
          "dump": {
            "files": 1,
            "add": 138,
            "del": 0
          },
          "build": {
            "files": 1,
            "add": 11,
            "del": 0
          },
          "documents": {
            "files": 11,
            "add": 3548,
            "del": 6
          },
          "boards": {
            "files": 36,
            "add": 47561,
            "del": 6279
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 44,
          "add": 51010,
          "del": 6279,
          "kinds": {
            "documents": 3449,
            "boards": 53840
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 22,
              "add": 44792,
              "del": 6005,
              "kinds": {
                "documents": 3424,
                "boards": 47373
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 19,
                  "add": 43868,
                  "del": 5823,
                  "kinds": {
                    "documents": 3424,
                    "boards": 46267
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 16,
                      "add": 43224,
                      "del": 5761,
                      "kinds": {
                        "documents": 3424,
                        "boards": 45561
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 21,
              "add": 6193,
              "del": 274,
              "kinds": {
                "boards": 6467
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/configuration/",
                  "files": 4,
                  "add": 5561,
                  "del": 0,
                  "kinds": {
                    "boards": 5561
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/logging-events/",
                  "files": 4,
                  "add": 200,
                  "del": 68,
                  "kinds": {
                    "boards": 268
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/ids-and-names/",
                  "files": 2,
                  "add": 22,
                  "del": 20,
                  "kinds": {
                    "boards": 42
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/settings/",
                  "files": 2,
                  "add": 22,
                  "del": 20,
                  "kinds": {
                    "boards": 42
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/text-codecs/",
                  "files": 2,
                  "add": 22,
                  "del": 20,
                  "kinds": {
                    "boards": 42
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/storage/",
                  "files": 2,
                  "add": 16,
                  "del": 16,
                  "kinds": {
                    "boards": 32
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 43,
          "add": 4209,
          "del": 0,
          "kinds": {
            "code": 1875,
            "tests": 2185,
            "dump": 138,
            "build": 11
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 41,
              "add": 4060,
              "del": 0,
              "kinds": {
                "code": 1875,
                "tests": 2185
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 17,
                  "add": 2185,
                  "del": 0,
                  "kinds": {
                    "tests": 2185
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 17,
                      "add": 2185,
                      "del": 0,
                      "kinds": {
                        "tests": 2185
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 24,
                  "add": 1875,
                  "del": 0,
                  "kinds": {
                    "code": 1875
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 24,
                      "add": 1875,
                      "del": 0,
                      "kinds": {
                        "code": 1875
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
              "add": 138,
              "del": 0,
              "kinds": {
                "dump": 138
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/dashboard.html",
          "add": 11563,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 4323,
          "del": 1725,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 4252,
          "del": 1687,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 4252,
          "del": 1687,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/plan.js",
          "add": 5859,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/plan.json",
          "add": 5856,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/configuration/index.html",
          "add": 3967,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/plan.md",
          "add": 2924,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/configuration/content.json",
          "add": 1471,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/plan.js",
          "add": 1234,
          "del": 223,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/plan.json",
          "add": 1234,
          "del": 223,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/dashboard.html",
          "add": 1227,
          "del": 216,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 320,
          "del": 70,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 302,
          "del": 56,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 302,
          "del": 56,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 262,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfig.kt",
          "add": 301,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/config/ConfigGatingTest.kt",
          "add": 256,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/final-implementation.md",
          "add": 255,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 175,
          "del": 65,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigLoadTest.kt",
          "add": 213,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt",
          "add": 213,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/consequences.md",
          "add": 213,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigSchemaTest.kt",
          "add": 211,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigEventsTest.kt",
          "add": 203,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigTest.kt",
          "add": 202,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 191,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 191,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 142,
          "del": 44,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigSchema.kt",
          "add": 173,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/ConfigNamesDeterministicTest.kt",
          "add": 152,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigKey.kt",
          "add": 139,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "bottools-core/api/bottools-core.api",
          "add": 138,
          "del": 0,
          "bin": false,
          "kind": "dump",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfigKeys.kt",
          "add": 136,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt",
          "add": 136,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/logging-events/index.html",
          "add": 100,
          "del": 34,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/config/ConfigFilesIntegrationTest.kt",
          "add": 131,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigNames.kt",
          "add": 122,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfigRules.kt",
          "add": 115,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "docs/dashboards/configuration/workspace.dsl",
          "add": 112,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/KeyResolver.kt",
          "add": 104,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/LoggingEventsTableGatingTest.kt",
          "add": 102,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/logging-events/content.json",
          "add": 80,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/BotConfigRulesDeterministicTest.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigPropertiesTest.kt",
          "add": 88,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "README.md",
          "add": 80,
          "del": 3,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigProperties.kt",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/UnknownNames.kt",
          "add": 70,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigFailureTest.kt",
          "add": 63,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/Secret.kt",
          "add": 61,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "configuration"
        }
      ],
      "rest": {
        "files": 40,
        "add": 932,
        "del": 114
      }
    }
  },
  "systems": [
    {
      "slug": "bot-runtime",
      "name": "Bot runtime",
      "slot": 2,
      "top": "Bot runtime",
      "status": "planned",
      "board": null
    },
    {
      "slug": "logging-events",
      "name": "Logging events",
      "slot": 12,
      "top": "Logging events",
      "status": "built",
      "board": "docs/dashboards/logging-events/index.html"
    },
    {
      "slug": "configuration",
      "name": "Configuration",
      "slot": 2,
      "top": "Bot runtime",
      "status": "built",
      "board": "docs/dashboards/configuration/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-25T20:56:59Z",
    "updated": "2026-12-25T20:56:59Z",
    "detail": "Landed in PR #93.",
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
        "text": "May a secret key carry a default, so that an application can declare a secret that may be absent?",
        "options": [
          "Yes, with the application's own type (recommended)",
          "Yes, and the library also ships the type",
          "No, a secret is always required"
        ],
        "answer": "Yes: a secret key may carry a default of the application's own type",
        "asked": "2026-12-25T17:06:14Z",
        "answered": "2026-12-25T17:11:02Z"
      },
      {
        "text": "Which durations do the four timeouts accept?",
        "options": [
          "One wide range for all four, 1 ms to 1 day (recommended)",
          "A tight range for each",
          "Any finite duration above zero"
        ],
        "answer": "One range for all four, from 1 ms to 1 day",
        "asked": "2026-12-25T17:06:14Z",
        "answered": "2026-12-25T17:11:02Z"
      },
      {
        "text": "Does this change add a dated note to the phase design's section 7.9, recording what the unit settles beyond its text?",
        "options": [
          "Yes, with this change (recommended)",
          "No"
        ],
        "answer": "Yes: this change adds a dated note to section 7.9",
        "asked": "2026-12-25T17:06:14Z",
        "answered": "2026-12-25T17:11:02Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "The secret and the failure",
        "state": "done",
        "rows": [
          "secret",
          "config-failure",
          "abi-dump-and-version"
        ],
        "brief": "A secret never shows its text, and a failed configuration lists every problem",
        "kind": "work",
        "steps": [
          {
            "id": "values",
            "name": "Secret, ConfigProblem and ConfigFailure",
            "state": "done",
            "finished": "2026-12-25T18:30:52Z"
          },
          {
            "id": "tests",
            "name": "SecretTest and ConfigFailureTest",
            "state": "done",
            "finished": "2026-12-25T18:31:15Z"
          },
          {
            "id": "dump",
            "name": "the ABI dump",
            "state": "done",
            "finished": "2026-12-25T18:31:24Z"
          }
        ],
        "started": "2026-12-25T18:29:50Z",
        "finished": "2026-12-25T18:31:25Z",
        "report": "Secret, ConfigProblem and ConfigFailure are in place with their documentation. Their 8 component cases pass. The ABI dump grew by 22 lines, from 631 to 653, exactly the lines the plan lists, and no landed line changed."
      },
      {
        "id": "s2",
        "name": "The reader",
        "state": "done",
        "rows": [
          "declared-keys",
          "names-and-sources",
          "unknown-keys",
          "core-events",
          "configuration-tests"
        ],
        "brief": "Declared keys are read in one pass from the environment, a properties file and their defaults",
        "kind": "work",
        "steps": [
          {
            "id": "names",
            "name": "ConfigNames and ConfigKey",
            "state": "done",
            "finished": "2026-12-25T18:32:04Z"
          },
          {
            "id": "inputs",
            "name": "ConfigInputs, SecretFiles and ConfigValues",
            "state": "done",
            "finished": "2026-12-25T18:32:25Z"
          },
          {
            "id": "resolving",
            "name": "KeyResolver, ConfigCheck and ConfigReport",
            "state": "done",
            "finished": "2026-12-25T18:32:50Z"
          },
          {
            "id": "schema",
            "name": "ConfigSchema, the unknown names and CoreEvents",
            "state": "done",
            "finished": "2026-12-25T18:33:37Z"
          },
          {
            "id": "tests",
            "name": "the reader's component and deterministic classes",
            "state": "done",
            "finished": "2026-12-25T18:35:50Z"
          }
        ],
        "started": "2026-12-25T18:31:25Z",
        "finished": "2026-12-25T18:35:51Z",
        "report": "The reader is in place: names, keys, inputs, resolving, checks, unknown names, the schema and the two events of CoreEvents. Its code is the plan's listings. The 27 component cases and 3 deterministic cases pass, the logging surface test covers CoreEvents, detekt reports nothing and the ABI dump is unchanged, because the reader is Experimental."
      },
      {
        "id": "s3",
        "name": "The bot's configuration",
        "state": "done",
        "rows": [
          "bot-config",
          "fields-and-rules",
          "abi-dump-and-version"
        ],
        "brief": "Twelve keys, their defaults and their rules make one configuration, loaded or built in code",
        "kind": "work",
        "steps": [
          {
            "id": "values",
            "name": "the shard, registration and intent values",
            "state": "done",
            "finished": "2026-12-25T18:36:17Z"
          },
          {
            "id": "rules",
            "name": "BotConfigRules and BotConfigKeys",
            "state": "done",
            "finished": "2026-12-25T18:36:51Z"
          },
          {
            "id": "config",
            "name": "BotConfig with its builder and load",
            "state": "done",
            "finished": "2026-12-25T18:37:24Z"
          },
          {
            "id": "tests",
            "name": "the component and deterministic classes of the bot's configuration",
            "state": "done",
            "finished": "2026-12-25T18:39:14Z"
          },
          {
            "id": "dump",
            "name": "the ABI dump",
            "state": "done",
            "finished": "2026-12-25T18:39:29Z"
          }
        ],
        "started": "2026-12-25T18:35:51Z",
        "finished": "2026-12-25T18:39:30Z",
        "report": "BotConfig is in place with its builder, load, the twelve keys and the rules both share, beside the shard, registration and intent values. The 15 component cases and 3 deterministic cases pass and detekt reports nothing. The ABI dump grew by 116 lines, from 653 to 769: the added classes are exactly those the plan lists, and no landed line changed."
      },
      {
        "id": "s4",
        "name": "Files",
        "state": "done",
        "rows": [
          "names-and-sources",
          "configuration-tests"
        ],
        "brief": "A properties file and real secret files feed a read",
        "kind": "work",
        "steps": [
          {
            "id": "properties",
            "name": "ConfigProperties",
            "state": "done",
            "finished": "2026-12-25T18:39:51Z"
          },
          {
            "id": "build",
            "name": "the variable the tests' process holds",
            "state": "done",
            "finished": "2026-12-25T18:40:10Z"
          },
          {
            "id": "tests",
            "name": "ConfigPropertiesTest and the integration class",
            "state": "done",
            "finished": "2026-12-25T18:40:55Z"
          }
        ],
        "started": "2026-12-25T18:39:30Z",
        "finished": "2026-12-25T18:40:56Z",
        "report": "ConfigProperties reads a properties text or file, and the module's test tasks hold the variable that one test reads from the process's own environment. The 3 component cases and the 5 integration cases with real files pass, and detekt reports nothing."
      },
      {
        "id": "s5",
        "name": "The events table, smoke and privacy",
        "state": "done",
        "rows": [
          "secret",
          "config-failure",
          "bot-config",
          "configuration-tests",
          "events-table"
        ],
        "brief": "The operator's table matches the code, each promise has a smoke case and no value is shown",
        "kind": "work",
        "steps": [
          {
            "id": "table",
            "name": "docs/logging-events.md and the test that holds it to the code",
            "state": "done",
            "finished": "2026-12-25T18:41:24Z"
          },
          {
            "id": "smoke",
            "name": "ConfigGatingTest",
            "state": "done",
            "finished": "2026-12-25T18:41:43Z"
          },
          {
            "id": "privacy",
            "name": "ConfigPrivacyNonFunctionalTest",
            "state": "done",
            "finished": "2026-12-25T18:42:33Z"
          }
        ],
        "started": "2026-12-25T18:40:56Z",
        "finished": "2026-12-25T18:42:34Z",
        "report": "The operator's table docs/logging-events.md is written, and a gating test keeps it equal to the code. The 10 gating cases and the 3 privacy cases pass, over 14 reads that are each given a secret or a value nothing may show, and detekt reports nothing."
      },
      {
        "id": "s6",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "The repository's documents describe the configuration and its events",
        "kind": "work",
        "steps": [
          {
            "id": "documents",
            "name": "README.md, CHANGELOG.md and CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-25T18:43:00Z"
          }
        ],
        "started": "2026-12-25T18:42:34Z",
        "finished": "2026-12-25T18:43:01Z",
        "report": "The README has the section on configuring a bot with its twelve keys, the changelog has two new entries, and the contributing guide has the rule on the events table. The text is the plan's. Both README examples compile against the module."
      },
      {
        "id": "s7",
        "name": "Proof",
        "state": "done",
        "rows": [
          "configuration-tests",
          "events-table",
          "abi-dump-and-version"
        ],
        "brief": "The module, the root scripts' agreement and the API reference pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "core",
            "name": "check bottools-core",
            "state": "done",
            "finished": "2026-12-25T18:43:58Z"
          },
          {
            "id": "sets",
            "name": "run each set's task",
            "state": "done",
            "finished": "2026-12-25T18:44:18Z"
          },
          {
            "id": "scripts",
            "name": "the root scripts' agreement test",
            "state": "done",
            "finished": "2026-12-25T18:44:29Z"
          },
          {
            "id": "reference",
            "name": "the umbrella's jars and the aggregated reference",
            "state": "done",
            "finished": "2026-12-25T18:45:08Z"
          }
        ],
        "started": "2026-12-25T18:43:01Z",
        "finished": "2026-12-25T18:45:21Z",
        "report": "Everything passes. The check of bottools-core ran 763 tests in 109 classes with none failed or skipped: gating 64, component 558, deterministic 94, integration 20, nonfunctional 27. Those are the plan's counts. Each new class has a result under its own set's task. The root scripts' agreement test passes with 17 cases. The umbrella's jars and the aggregated API reference build and verify, and the reference has the pages of the config package.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 3's findings",
          "state": "done",
          "finished": "2026-12-25T19:11:17Z",
          "report": "The two minor test gaps are filled. The core module's tests and test lint pass with 778 tests."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-25T20:56:59Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T16:39:04Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T16:39:04Z",
          "ended": "2026-12-25T17:06:14Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T16:39:04Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "May a secret key carry a default, so that an application can declare a secret that may be absent?",
              "options": [
                "Yes, with the application's own type (recommended)",
                "Yes, and the library also ships the type",
                "No, a secret is always required"
              ],
              "answer": "Yes: a secret key may carry a default of the application's own type",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            },
            {
              "text": "Which durations do the four timeouts accept?",
              "options": [
                "One wide range for all four, 1 ms to 1 day (recommended)",
                "A tight range for each",
                "Any finite duration above zero"
              ],
              "answer": "One range for all four, from 1 ms to 1 day",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            },
            {
              "text": "Does this change add a dated note to the phase design's section 7.9, recording what the unit settles beyond its text?",
              "options": [
                "Yes, with this change (recommended)",
                "No"
              ],
              "answer": "Yes: this change adds a dated note to section 7.9",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-25T17:11:02Z",
          "ended": "2026-12-25T17:11:34Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T17:11:02Z"
          },
          "detail": "All three recommendations taken: a secret key may carry a default of the application's own type; one range of 1 ms to 1 day for the four timeouts; a dated note on the phase design's section 7.9.",
          "interview": [
            {
              "text": "May a secret key carry a default, so that an application can declare a secret that may be absent?",
              "options": [
                "Yes, with the application's own type (recommended)",
                "Yes, and the library also ships the type",
                "No, a secret is always required"
              ],
              "answer": "Yes: a secret key may carry a default of the application's own type",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            },
            {
              "text": "Which durations do the four timeouts accept?",
              "options": [
                "One wide range for all four, 1 ms to 1 day (recommended)",
                "A tight range for each",
                "Any finite duration above zero"
              ],
              "answer": "One range for all four, from 1 ms to 1 day",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            },
            {
              "text": "Does this change add a dated note to the phase design's section 7.9, recording what the unit settles beyond its text?",
              "options": [
                "Yes, with this change (recommended)",
                "No"
              ],
              "answer": "Yes: this change adds a dated note to section 7.9",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-25T17:11:34Z",
          "ended": "2026-12-25T18:24:08Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-25T18:23:09Z"
          },
          "detail": "The consequences record the first events that core logs, the inputs its test tasks gain, what the bot runtime and MagicBot take, nine gaps that stay and each follow-up with its owner.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-25T17:11:34Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-25T17:11:34Z",
                "finished": "2026-12-25T17:57:34Z",
                "report": "The parsers, the logging events, the failure base and the ids that this unit builds on match the phase design as built, so its scope, seams and tiers stand."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-25T17:57:34Z",
                "finished": "2026-12-25T18:09:30Z",
                "report": "The draft holds seven stages, every main file in full, the exact document texts, the ABI dump and 77 test cases in 15 classes."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-25T18:09:30Z",
                    "finished": "2026-12-25T18:16:34Z",
                    "report": "The plan is accepted: its listings build, its 77 test cases pass, and the check added comments to the patterns, made two descriptions exact and gave each follow-up one home.",
                    "result": "accepted"
                  }
                ],
                "started": "2026-12-25T18:18:52Z",
                "reopened": "A key that a later release adds can meet one that an application already declares, and the plan did not say what follows or how to avoid it.",
                "finished": "2026-12-25T18:19:23Z",
                "report": "The plan is accepted: its README text, its KDoc and its risks now say that an application keeps its keys under a namespace of its own, because a later release can add keys.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-25T18:16:34Z",
                    "finished": "2026-12-25T18:18:52Z",
                    "report": "The change's surroundings are gone through, and the record of them is not written yet."
                  }
                ],
                "started": "2026-12-25T18:19:23Z",
                "finished": "2026-12-25T18:23:09Z",
                "report": "The consequences record the first events that core logs, the inputs its test tasks gain, what the bot runtime and MagicBot take, nine gaps that stay and each follow-up with its owner."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-25T18:23:09Z",
                "finished": "2026-12-25T18:24:08Z",
                "report": "The plan is accepted, with seven stages and nothing left open."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-25T18:24:08Z",
          "ended": "2026-12-25T18:29:50Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-25T18:24:08Z"
          },
          "detail": "The plan is accepted, with seven stages and nothing left open.",
          "branch": "feat/issue-72-configuration"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-25T18:29:50Z",
          "ended": "2026-12-25T18:46:15Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T18:45:21Z",
            "note": "s7 reported done; Quality Review next"
          },
          "detail": "Everything passes. The check of bottools-core ran 763 tests in 109 classes with none failed or skipped: gating 64, component 558, deterministic 94, integration 20, nonfunctional 27. Those are the plan's counts. Each new class has a result under its own set's task. The root scripts' agreement test passes with 17 cases. The umbrella's jars and the aggregated API reference build and verify, and the reference has the pages of the config package.",
          "stages": [
            {
              "id": "s1",
              "name": "The secret and the failure",
              "state": "done",
              "rows": [
                "secret",
                "config-failure",
                "abi-dump-and-version"
              ],
              "brief": "A secret never shows its text, and a failed configuration lists every problem",
              "kind": "work",
              "steps": [
                {
                  "id": "values",
                  "name": "Secret, ConfigProblem and ConfigFailure",
                  "state": "done",
                  "finished": "2026-12-25T18:30:52Z"
                },
                {
                  "id": "tests",
                  "name": "SecretTest and ConfigFailureTest",
                  "state": "done",
                  "finished": "2026-12-25T18:31:15Z"
                },
                {
                  "id": "dump",
                  "name": "the ABI dump",
                  "state": "done",
                  "finished": "2026-12-25T18:31:24Z"
                }
              ],
              "started": "2026-12-25T18:29:50Z",
              "finished": "2026-12-25T18:31:25Z",
              "report": "Secret, ConfigProblem and ConfigFailure are in place with their documentation. Their 8 component cases pass. The ABI dump grew by 22 lines, from 631 to 653, exactly the lines the plan lists, and no landed line changed."
            },
            {
              "id": "s2",
              "name": "The reader",
              "state": "done",
              "rows": [
                "declared-keys",
                "names-and-sources",
                "unknown-keys",
                "core-events",
                "configuration-tests"
              ],
              "brief": "Declared keys are read in one pass from the environment, a properties file and their defaults",
              "kind": "work",
              "steps": [
                {
                  "id": "names",
                  "name": "ConfigNames and ConfigKey",
                  "state": "done",
                  "finished": "2026-12-25T18:32:04Z"
                },
                {
                  "id": "inputs",
                  "name": "ConfigInputs, SecretFiles and ConfigValues",
                  "state": "done",
                  "finished": "2026-12-25T18:32:25Z"
                },
                {
                  "id": "resolving",
                  "name": "KeyResolver, ConfigCheck and ConfigReport",
                  "state": "done",
                  "finished": "2026-12-25T18:32:50Z"
                },
                {
                  "id": "schema",
                  "name": "ConfigSchema, the unknown names and CoreEvents",
                  "state": "done",
                  "finished": "2026-12-25T18:33:37Z"
                },
                {
                  "id": "tests",
                  "name": "the reader's component and deterministic classes",
                  "state": "done",
                  "finished": "2026-12-25T18:35:50Z"
                }
              ],
              "started": "2026-12-25T18:31:25Z",
              "finished": "2026-12-25T18:35:51Z",
              "report": "The reader is in place: names, keys, inputs, resolving, checks, unknown names, the schema and the two events of CoreEvents. Its code is the plan's listings. The 27 component cases and 3 deterministic cases pass, the logging surface test covers CoreEvents, detekt reports nothing and the ABI dump is unchanged, because the reader is Experimental."
            },
            {
              "id": "s3",
              "name": "The bot's configuration",
              "state": "done",
              "rows": [
                "bot-config",
                "fields-and-rules",
                "abi-dump-and-version"
              ],
              "brief": "Twelve keys, their defaults and their rules make one configuration, loaded or built in code",
              "kind": "work",
              "steps": [
                {
                  "id": "values",
                  "name": "the shard, registration and intent values",
                  "state": "done",
                  "finished": "2026-12-25T18:36:17Z"
                },
                {
                  "id": "rules",
                  "name": "BotConfigRules and BotConfigKeys",
                  "state": "done",
                  "finished": "2026-12-25T18:36:51Z"
                },
                {
                  "id": "config",
                  "name": "BotConfig with its builder and load",
                  "state": "done",
                  "finished": "2026-12-25T18:37:24Z"
                },
                {
                  "id": "tests",
                  "name": "the component and deterministic classes of the bot's configuration",
                  "state": "done",
                  "finished": "2026-12-25T18:39:14Z"
                },
                {
                  "id": "dump",
                  "name": "the ABI dump",
                  "state": "done",
                  "finished": "2026-12-25T18:39:29Z"
                }
              ],
              "started": "2026-12-25T18:35:51Z",
              "finished": "2026-12-25T18:39:30Z",
              "report": "BotConfig is in place with its builder, load, the twelve keys and the rules both share, beside the shard, registration and intent values. The 15 component cases and 3 deterministic cases pass and detekt reports nothing. The ABI dump grew by 116 lines, from 653 to 769: the added classes are exactly those the plan lists, and no landed line changed."
            },
            {
              "id": "s4",
              "name": "Files",
              "state": "done",
              "rows": [
                "names-and-sources",
                "configuration-tests"
              ],
              "brief": "A properties file and real secret files feed a read",
              "kind": "work",
              "steps": [
                {
                  "id": "properties",
                  "name": "ConfigProperties",
                  "state": "done",
                  "finished": "2026-12-25T18:39:51Z"
                },
                {
                  "id": "build",
                  "name": "the variable the tests' process holds",
                  "state": "done",
                  "finished": "2026-12-25T18:40:10Z"
                },
                {
                  "id": "tests",
                  "name": "ConfigPropertiesTest and the integration class",
                  "state": "done",
                  "finished": "2026-12-25T18:40:55Z"
                }
              ],
              "started": "2026-12-25T18:39:30Z",
              "finished": "2026-12-25T18:40:56Z",
              "report": "ConfigProperties reads a properties text or file, and the module's test tasks hold the variable that one test reads from the process's own environment. The 3 component cases and the 5 integration cases with real files pass, and detekt reports nothing."
            },
            {
              "id": "s5",
              "name": "The events table, smoke and privacy",
              "state": "done",
              "rows": [
                "secret",
                "config-failure",
                "bot-config",
                "configuration-tests",
                "events-table"
              ],
              "brief": "The operator's table matches the code, each promise has a smoke case and no value is shown",
              "kind": "work",
              "steps": [
                {
                  "id": "table",
                  "name": "docs/logging-events.md and the test that holds it to the code",
                  "state": "done",
                  "finished": "2026-12-25T18:41:24Z"
                },
                {
                  "id": "smoke",
                  "name": "ConfigGatingTest",
                  "state": "done",
                  "finished": "2026-12-25T18:41:43Z"
                },
                {
                  "id": "privacy",
                  "name": "ConfigPrivacyNonFunctionalTest",
                  "state": "done",
                  "finished": "2026-12-25T18:42:33Z"
                }
              ],
              "started": "2026-12-25T18:40:56Z",
              "finished": "2026-12-25T18:42:34Z",
              "report": "The operator's table docs/logging-events.md is written, and a gating test keeps it equal to the code. The 10 gating cases and the 3 privacy cases pass, over 14 reads that are each given a secret or a value nothing may show, and detekt reports nothing."
            },
            {
              "id": "s6",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "The repository's documents describe the configuration and its events",
              "kind": "work",
              "steps": [
                {
                  "id": "documents",
                  "name": "README.md, CHANGELOG.md and CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-25T18:43:00Z"
                }
              ],
              "started": "2026-12-25T18:42:34Z",
              "finished": "2026-12-25T18:43:01Z",
              "report": "The README has the section on configuring a bot with its twelve keys, the changelog has two new entries, and the contributing guide has the rule on the events table. The text is the plan's. Both README examples compile against the module."
            },
            {
              "id": "s7",
              "name": "Proof",
              "state": "done",
              "rows": [
                "configuration-tests",
                "events-table",
                "abi-dump-and-version"
              ],
              "brief": "The module, the root scripts' agreement and the API reference pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core",
                  "state": "done",
                  "finished": "2026-12-25T18:43:58Z"
                },
                {
                  "id": "sets",
                  "name": "run each set's task",
                  "state": "done",
                  "finished": "2026-12-25T18:44:18Z"
                },
                {
                  "id": "scripts",
                  "name": "the root scripts' agreement test",
                  "state": "done",
                  "finished": "2026-12-25T18:44:29Z"
                },
                {
                  "id": "reference",
                  "name": "the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-25T18:45:08Z"
                }
              ],
              "started": "2026-12-25T18:43:01Z",
              "finished": "2026-12-25T18:45:21Z",
              "report": "Everything passes. The check of bottools-core ran 763 tests in 109 classes with none failed or skipped: gating 64, component 558, deterministic 94, integration 20, nonfunctional 27. Those are the plan's counts. Each new class has a result under its own set's task. The root scripts' agreement test passes with 17 cases. The umbrella's jars and the aggregated API reference build and verify, and the reference has the pages of the config package.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-25T18:46:15Z",
          "ended": "2026-12-25T18:53:05Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T18:46:15Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:53:05Z",
              "findings": {
                "test": 10,
                "code": 0
              },
              "severity": {
                "minor": 2,
                "other": 8
              },
              "route": "remediation",
              "note": "The code has no finding. All 803 tests this review ran, in 112 classes of three modules, passed, and none was skipped. All 10 findings are on the tests, 2 of them minor. They touch the declared keys, where a value comes from, the unknown keys, the two events, `BotConfig`, the failure that lists every problem, and the configuration tests as a whole."
            }
          ]
        },
        {
          "since": "2026-12-25T18:55:58Z",
          "ended": "2026-12-25T19:03:20Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T18:55:58Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T19:03:20Z",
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
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/949b5d33/tests/index.html",
              "note": "All 776 tests this review ran, in 109 classes of `bottools-core`, passed, and none was skipped. It had 4 findings, 2 of them minor. Two component cases were missing: that a schema made from another keeps its checks and its reserved namespaces, and that the shard range is read by its property name. The changelog and the as-built record did not yet say, as the KDoc and the README did, that a problem never holds the text read for a key."
            }
          ]
        },
        {
          "since": "2026-12-25T19:04:29Z",
          "ended": "2026-12-25T19:10:12Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T19:04:29Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T19:10:12Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/dda89436/tests/index.html",
              "note": "All 817 tests this review ran, in 112 classes of three modules, passed, and none was skipped. It had 3 findings, all minor, one of them counted under code though the review found no defect there. Two test cases were missing: one for the checks that a schema made from another keeps, and one for reading a properties file. They touch the declared keys, where a value comes from, and the configuration tests, and were to be added on the spot, with no further review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-25T18:53:05Z",
          "ended": "2026-12-25T18:55:58Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T18:55:58Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Thirteen test cases were added for the gaps found, and the comments and README now say that a problem never holds the text read for a key. The core module's checks pass with 776 tests.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-25T18:55:58Z",
                "report": "Thirteen test cases were added for the gaps found, and the comments and README now say that a problem never holds the text read for a key. The core module's checks pass with 776 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-25T18:55:58Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:53:05Z",
              "findings": {
                "test": 10,
                "code": 0
              },
              "severity": {
                "minor": 2,
                "other": 8
              },
              "route": "remediation",
              "note": "The code has no finding. All 803 tests this review ran, in 112 classes of three modules, passed, and none was skipped. All 10 findings are on the tests, 2 of them minor. They touch the declared keys, where a value comes from, the unknown keys, the two events, `BotConfig`, the failure that lists every problem, and the configuration tests as a whole."
            }
          ]
        },
        {
          "since": "2026-12-25T19:03:20Z",
          "ended": "2026-12-25T19:04:29Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T19:04:29Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "One component case was added for what a derived schema keeps, the shard range case now also reads the property name, and the changelog and the as-built record carry the narrowed wording. The core module's checks pass with 777 tests.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-25T19:04:29Z",
                "report": "One component case was added for what a derived schema keeps, the shard range case now also reads the property name, and the changelog and the as-built record carry the narrowed wording. The core module's checks pass with 777 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-25T19:04:29Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T19:03:20Z",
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
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/949b5d33/tests/index.html",
              "note": "All 776 tests this review ran, in 109 classes of `bottools-core`, passed, and none was skipped. It had 4 findings, 2 of them minor. Two component cases were missing: that a schema made from another keeps its checks and its reserved namespaces, and that the shard range is read by its property name. The changelog and the as-built record did not yet say, as the KDoc and the README did, that a problem never holds the text read for a key."
            }
          ]
        },
        {
          "since": "2026-12-25T19:10:12Z",
          "ended": "2026-12-25T19:11:17Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T19:11:17Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The two minor test gaps are filled. The core module's tests and test lint pass with 778 tests.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "finished": "2026-12-25T19:11:17Z",
                "report": "The two minor test gaps are filled. The core module's tests and test lint pass with 778 tests."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T19:10:12Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/dda89436/tests/index.html",
              "note": "All 817 tests this review ran, in 112 classes of three modules, passed, and none was skipped. It had 3 findings, all minor, one of them counted under code though the review found no defect there. Two test cases were missing: one for the checks that a schema made from another keeps, and one for reading a properties file. They touch the declared keys, where a value comes from, and the configuration tests, and were to be added on the spot, with no further review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-25T19:11:17Z",
          "ended": "2026-12-25T20:33:40Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-25T20:32:19Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-25T19:11:17Z",
                "finished": "2026-12-25T19:29:21Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-25T19:29:21Z",
                "finished": "2026-12-25T19:44:31Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-25T19:44:31Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-25T19:44:31Z",
                "finished": "2026-12-25T20:06:53Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-25T20:06:53Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-25T20:14:43Z",
                "finished": "2026-12-25T20:29:26Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-25T20:29:26Z",
                "finished": "2026-12-25T20:32:19Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-25T20:33:40Z",
          "ended": "2026-12-25T20:34:51Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-25T20:33:40Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-25T20:34:51Z",
          "ended": "2026-12-25T20:56:59Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-25T20:45:01Z"
          },
          "detail": "Landed in PR #93."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T18:53:05Z",
        "findings": {
          "test": 10,
          "code": 0
        },
        "severity": {
          "minor": 2,
          "other": 8
        },
        "route": "remediation",
        "note": "The code has no finding. All 803 tests this review ran, in 112 classes of three modules, passed, and none was skipped. All 10 findings are on the tests, 2 of them minor. They touch the declared keys, where a value comes from, the unknown keys, the two events, `BotConfig`, the failure that lists every problem, and the configuration tests as a whole."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T19:03:20Z",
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
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/949b5d33/tests/index.html",
        "note": "All 776 tests this review ran, in 109 classes of `bottools-core`, passed, and none was skipped. It had 4 findings, 2 of them minor. Two component cases were missing: that a schema made from another keeps its checks and its reserved namespaces, and that the shard range is read by its property name. The changelog and the as-built record did not yet say, as the KDoc and the README did, that a problem never holds the text read for a key."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T19:10:12Z",
        "findings": {
          "test": 2,
          "code": 1
        },
        "severity": {
          "minor": 3,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/dda89436/tests/index.html",
        "note": "All 817 tests this review ran, in 112 classes of three modules, passed, and none was skipped. It had 3 findings, all minor, one of them counted under code though the review found no defect there. Two test cases were missing: one for the checks that a schema made from another keeps, and one for reading a properties file. They touch the declared keys, where a value comes from, and the configuration tests, and were to be added on the spot, with no further review."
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
        "since": "2026-12-25T17:06:14Z",
        "ended": "2026-12-25T17:11:02Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-25T19:11:17Z",
          "finished": "2026-12-25T19:29:21Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-25T19:29:21Z",
          "finished": "2026-12-25T19:44:31Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-25T19:44:31Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-25T19:44:31Z",
          "finished": "2026-12-25T20:06:53Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-25T20:06:53Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-25T20:14:43Z",
          "finished": "2026-12-25T20:29:26Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-25T20:29:26Z",
          "finished": "2026-12-25T20:32:19Z"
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
      "note": "written on this board at sized from #4's research summary, its findings on the configuration reader and architecture §2.1, with this unit's row in §13.1, and from the code at the baseline, which holds the parsers of #67 and the logging events of #68"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.9 and §7.10, with its changes to the parent design (§11.1) and its alternatives (§12), and the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "seven stages, from the secret and the failure to a last one that proves the module and the API reference, with the consequences; the plan adds the options it weighed on the problems' text, the places a value comes from, the library's own keys, the timeouts, the events and the tests, and the phase design carries a dated note on the points this unit settles"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-25",
      "ref": "PR #93",
      "note": "merged as 9af37da"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (three answers about what the configuration unit settles)"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The parsers, the logging events, the failure base and the ids that this unit builds on match the phase design as built, so its scope, seams and tiers stand."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft holds seven stages, every main file in full, the exact document texts, the ABI dump and 77 test cases in 15 classes."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: its listings build, its 77 test cases pass, and the check added comments to the patterns, made two descriptions exact and gave each follow-up one home."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage reopened: check/accept, round 2 · write consequences: done — The change's surroundings are gone through, and the record of them is not written yet."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: write consequences, round 2 · check/accept: accepted — The plan is accepted: its README text, its KDoc and its risks now say that an application keeps its keys under a namespace of its own, because a later release can add keys."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record the first events that core logs, the inputs its test tasks gain, what the bot runtime and MagicBot take, nine gaps that stay and each follow-up with its owner."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Branch `feat/issue-72-configuration` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s1 done; s2 current: The reader"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s2 done; s3 current: The bot's configuration"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s3 done; s4 current: Files"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s4 done; s5 current: The events table, smoke and privacy"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s5 done; s6 current: Documents"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s6 done; s7 current: Proof"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: changes requested, 10 findings (2 minor, 8 other; 10 test)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction: 1 stage done; Quality Review 2 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: changes requested, 4 findings (2 minor, 2 other; 2 test, 2 code)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 3: changes requested, 3 findings (3 minor; 2 test, 1 code)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landed in PR #93, merge 9af37da",
      "ref": "PR #93"
    }
  ],
  "rows": [
    {
      "id": "secret",
      "group": "Code",
      "name": "`Secret`, the value that never prints itself",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "No type marks a value as secret. A token is a plain `String`, so a template, an exception's text or a log field can carry it, and nothing in the code stops that.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:75` — the earlier bot hands the token on as a plain text",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventFields.kt:217` — an event's text field takes any string and cannot tell a secret",
          "`../architecture.md:1242` — a secret that reaches a log or a message is a risk of the whole phase"
        ],
        "source": "../research/configuration-reader.md F11",
        "link": "../research/configuration-reader.md#f11-secret-prior-art"
      },
      "options": [
        {
          "id": "final-class-expose",
          "name": "A final class over a `String`, with a constant `toString` and its value read only through `expose()`",
          "verdict": "accepted",
          "why": "The one way to the value is a named call that a review can search for. Equality goes through `MessageDigest.isEqual` and `hashCode` is constant, so no part of the value reaches a log or a hash table.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "char-array",
          "name": "A `CharArray` that can be wiped",
          "verdict": "declined",
          "why": "JDA takes the token as a `String` and the environment hands out `String`s, so the array would be a second copy beside one that cannot be wiped.",
          "source": "../research/configuration-reader.md F11",
          "link": "../research/configuration-reader.md#f11-secret-prior-art"
        },
        {
          "id": "data-class-secret",
          "name": "A `data class` with a masked `toString`",
          "verdict": "declined",
          "why": "Its generated `component1`, `copy` and `hashCode`, and its public property, all give the value away.",
          "source": "../research/configuration-reader.md F11",
          "link": "../research/configuration-reader.md#f11-secret-prior-art"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`Secret` is a final class that prints as `Secret(***)`, whatever text it holds.",
            "ref": "plan.md#61-secret-configproblem-configfailure",
            "excerpt": {
              "ref": "plan.md#61-secret-configproblem-configfailure",
              "heading": "6.1 `Secret`, `ConfigProblem`, `ConfigFailure`",
              "paragraph": "`Secret.kt` (s1). The constant `hashCode` is deliberate, and `equals` compares bytes, so two texts that UTF-8 encodes alike are equal.",
              "hash": "01b4a587fac9"
            }
          },
          {
            "text": "`expose()` is the only way to its text.",
            "ref": "plan.md#61-secret-configproblem-configfailure",
            "excerpt": {
              "ref": "plan.md#61-secret-configproblem-configfailure",
              "heading": "6.1 `Secret`, `ConfigProblem`, `ConfigFailure`",
              "paragraph": "`Secret.kt` (s1). The constant `hashCode` is deliberate, and `equals` compares bytes, so two texts that UTF-8 encodes alike are equal.",
              "hash": "01b4a587fac9"
            }
          },
          {
            "text": "Two secrets are equal by their text.",
            "ref": "plan.md#61-secret-configproblem-configfailure",
            "excerpt": {
              "ref": "plan.md#61-secret-configproblem-configfailure",
              "heading": "6.1 `Secret`, `ConfigProblem`, `ConfigFailure`",
              "paragraph": "`Secret.kt` (s1). The constant `hashCode` is deliberate, and `equals` compares bytes, so two texts that UTF-8 encodes alike are equal.",
              "hash": "01b4a587fac9"
            }
          },
          {
            "text": "Every secret has one and the same hash.",
            "ref": "plan.md#61-secret-configproblem-configfailure",
            "excerpt": {
              "ref": "plan.md#61-secret-configproblem-configfailure",
              "heading": "6.1 `Secret`, `ConfigProblem`, `ConfigFailure`",
              "paragraph": "`Secret.kt` (s1). The constant `hashCode` is deliberate, and `equals` compares bytes, so two texts that UTF-8 encodes alike are equal.",
              "hash": "01b4a587fac9"
            }
          }
        ],
        "defense": "A token goes into messages, log lines and other types that hold it. A type that prints one fixed text keeps it out of all of them without anyone having to remember. The constant hash is deliberate, because a hash of the text would say something about it.",
        "steps": [
          {
            "id": "s1.values",
            "what": "Add `Secret`, whose text only `expose()` gives.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/Secret.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-secret-configproblem-configfailure"
          },
          {
            "id": "s1.tests",
            "what": "Test what it gives back, its equality, its one hash and its one printed text.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/SecretTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s5.privacy",
            "what": "Test that nothing that holds a secret prints it.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `SecretTest` (new, 4 cases): the text, equality, the hash and printed text, and that a secret is neither a text nor serializable",
          "nonfunctional — `ConfigPrivacyNonFunctionalTest` (new, shared): a secret, and each type that holds one, prints nothing of it"
        ],
        "risks": [
          "A text taken out with `expose()` is printed and logged like any other",
          "The text stays in memory as long as its `Secret` does",
          "Two malformed secrets can be equal, because UTF-8 turns an unpaired surrogate into `?`"
        ],
        "source": "plan.md §6.1, §8.2, §9",
        "link": "plan.md#61-secret-configproblem-configfailure"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/Secret.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/SecretTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt"
        ],
        "statements": [
          {
            "text": "`Secret` was built as a final class that prints as `Secret(***)`, whatever text it holds. A test found the text in nothing that holds a secret: the configuration, its builder, the values read, the inputs, a key with a secret default and its schema.",
            "state": "as-planned"
          },
          {
            "text": "`expose()` was made the only way to the text.",
            "state": "as-planned"
          },
          {
            "text": "Two secrets were made equal by their text.",
            "state": "as-planned"
          },
          {
            "text": "Every secret was given one and the same hash.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "config-failure",
      "group": "Code",
      "name": "`ConfigFailure` and `ConfigProblem`, every problem at once",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing reports what is wrong with a bot's configuration. The earlier bot prints the error of a missing key file and goes on to build JDA with no token. A reader that stops at its first problem would make an operator fix one line per start.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:69` — a key file that cannot be read is printed, and start-up goes on",
          "`../architecture.md:68` — `BotConfig.load` returns every configuration problem in one `Result`, the phase's second acceptance criterion",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt:23` — the base each expected failure extends, with no kind for configuration"
        ],
        "source": "../research/configuration-reader.md F3",
        "link": "../research/configuration-reader.md#f3-accumulation-in-comparable-libraries-is-a-list-of-problems-assembled-by-a-first-pass-that-never-throws-on-the-first"
      },
      "options": [
        {
          "id": "one-failure-with-every-problem",
          "name": "One `ConfigFailure` holding every `ConfigProblem`, in schema order and then check order",
          "verdict": "accepted",
          "why": "An operator sees the application's problems and the library's in one list. Each problem names its key and variables as text, so no Experimental type reaches the signature of `load`.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "first-problem-only",
          "name": "A failure for the first problem found",
          "verdict": "declined",
          "why": "Each start would show one mistake, and the acceptance criterion asks for all of them.",
          "source": "../research/configuration-reader.md F3",
          "link": "../research/configuration-reader.md#f3-accumulation-in-comparable-libraries-is-a-list-of-problems-assembled-by-a-first-pass-that-never-throws-on-the-first"
        },
        {
          "id": "echo-the-value",
          "name": "The rejected value repeated in the problem",
          "verdict": "declined",
          "why": "A secret's text could reach a message. A parser says what was expected and never repeats its input.",
          "source": "../research/configuration-reader.md §5",
          "link": "../research/configuration-reader.md#5-pitfalls--regrets"
        },
        {
          "id": "path-in-the-problem",
          "name": "The path of a secret file named in its problem",
          "verdict": "declined",
          "why": "The path is the text of a variable, and a problem holds no value that was read. The problem names the variable instead.",
          "source": "plan.md §5.9",
          "link": "plan.md#59-files"
        },
        {
          "id": "any-failure-text",
          "name": "The text of any failure of a parser passed on",
          "verdict": "declined",
          "why": "Its text may hold the input. Only the phrase of a `ValueFormatException` is taken, and every other failure gets fixed words.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-resolving-one-key"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One `ConfigFailure` holds every problem of a read, in the order of the keys and then of the checks.",
            "ref": "plan.md#52-a-read-in-order",
            "excerpt": {
              "ref": "plan.md#52-a-read-in-order",
              "heading": "5.2 A read, in order",
              "paragraph": "`ConfigSchema.read` is one pass on the calling thread:",
              "hash": "150b8837a048"
            }
          },
          {
            "text": "A problem names what to set and what was expected.",
            "ref": "plan.md#55-problems-and-their-messages",
            "excerpt": {
              "ref": "plan.md#55-problems-and-their-messages",
              "heading": "5.5 Problems and their messages",
              "paragraph": "`ConfigFailure.message` is `The configuration has 1 problem:` or `The configuration has <n> problems:`, then `\\n- <message>` for each problem. The messages below are for the prefix `BOT` and the key `x.y`.",
              "hash": "317cb0e75d74"
            }
          },
          {
            "text": "A problem never holds a value that was read, the path in a `_FILE` variable included.",
            "ref": "plan.md#55-problems-and-their-messages",
            "excerpt": {
              "ref": "plan.md#55-problems-and-their-messages",
              "heading": "5.5 Problems and their messages",
              "paragraph": "`ConfigFailure.message` is `The configuration has 1 problem:` or `The configuration has <n> problems:`, then `\\n- <message>` for each problem. The messages below are for the prefix `BOT` and the key `x.y`.",
              "hash": "317cb0e75d74"
            }
          }
        ],
        "defense": "An operator corrects a configuration once, from one list, and each problem names the variable or the property to set. An application adds a problem only through a check, so the wording and the order stay the reader's. What a parser or a reading function throws is answered in fixed words, because its own text can hold the input.",
        "steps": [
          {
            "id": "s1.values",
            "what": "Add `ConfigProblem` and `ConfigFailure`, whose message has one line for each problem.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigProblem.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigFailure.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-secret-configproblem-configfailure"
          },
          {
            "id": "s1.tests",
            "what": "Test the message, the equality of both and the list that cannot be changed.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigFailureTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s5.privacy",
            "what": "Test that no failure of a read holds a value.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `ConfigFailureTest` (new, 4 cases): the message, equality and the fixed list",
          "gating — `ConfigGatingTest` (new, shared): a load returns every problem in one failure, the phase's second acceptance criterion",
          "nonfunctional — `ConfigPrivacyNonFunctionalTest` (new, shared): no failure of a read holds a value"
        ],
        "risks": [
          "An application's own parser can put a secret's text in its phrase, and nothing checks it"
        ],
        "source": "plan.md §5.5, §5.14, §6.1",
        "link": "plan.md#55-problems-and-their-messages"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigProblem.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigFailure.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigFailureTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/config/ConfigGatingTest.kt"
        ],
        "statements": [
          {
            "text": "One `ConfigFailure` held every problem of a read, the keys' in the order they are declared and then the checks'.",
            "state": "as-planned"
          },
          {
            "text": "A problem named the variable or the property to set and what was expected of it.",
            "state": "as-planned"
          },
          {
            "text": "No problem held the text that was read for a key, but what was expected can follow from the value of another key: a shard range outside its total is told the highest shard id, one below the total that was read. A test gave a marked text to 12 reads that fail, the path in a `_FILE` variable among them, and found it in no problem, no failure and no stack trace.",
            "state": "amended",
            "ref": "final-implementation.md#what-the-documentation-says-a-problem-never-holds",
            "excerpt": {
              "ref": "final-implementation.md#what-the-documentation-says-a-problem-never-holds",
              "heading": "What the documentation says a problem never holds",
              "paragraph": "Departs from: · plan §7, by which the message of a problem \"never holds a value that was read\"; · plan §6.13, by which the README says \"never with a value that was read\" and the changelog \"never with a value\". · As built: the KDoc of `ConfigFailure` and of `ConfigProblem.message` says that neither holds the text that was read for a key, and that what was expected can follow from the value of another key. The README and the changelog say \"never with the text read for a key\", and the lines of the changelog's entry break elsewhere. No message differs from the plan's. · Reasoning: one message …",
              "hash": "c58fd1449cb4"
            }
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `ConfigFailure` also shows an example of the message, and that of `ConfigProblem` also says that a problem is immutable.",
            "why": "The example shows what an operator reads. That a problem is immutable is a fact of the design.",
            "when": "recorded at stage s7, Proof",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "what": "The KDoc of `ConfigFailure` and of `ConfigProblem.message` promises that neither holds the text that was read for a key, where the plan promises no value that was read. It adds that what was expected can follow from the value of another key. No message differs.",
            "why": "The message for a shard range outside its total, as the plan words it, states the highest shard id, which is one below the total that was read.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#what-the-documentation-says-a-problem-never-holds",
            "link": "plan.md#7-documentation-impact"
          }
        ]
      }
    },
    {
      "id": "declared-keys",
      "group": "Code",
      "name": "The reader: declared keys, one pass",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing declares which keys a bot reads. Without the declared set, no code can tell a mistyped key from a real one, find two keys that share one variable, or know which values are secret. An application also has no way to add its own keys to the library's.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:66` — the earlier bot takes three values by their line number in the file",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextParser.kt:31` — a parser reads a text into a typed value, and no key holds one",
          "`../architecture.md:41` — a public reader gives one list of problems for an application's keys and the library's"
        ],
        "source": "../research/configuration-reader.md F1",
        "link": "../research/configuration-reader.md#f1-declared-names-are-the-unit-that-mature-configuration-libraries-validate-a-name-lookup-api-alone-is-what-they-leave-behind"
      },
      "options": [
        {
          "id": "declared-keys-one-pass",
          "name": "Typed `ConfigKey`s gathered in a `ConfigSchema` and read in one pass, with checks across keys",
          "verdict": "accepted",
          "why": "The declared set is known before any value is read, which is what finds unknown keys, collisions and secrets. The reader stays Experimental until an application has built against it.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "reading-session",
          "name": "A reading session, where each read may depend on the last",
          "verdict": "declined",
          "why": "A session cannot know the declared set before it reads, so it finds neither unknown keys nor collisions. A check that names the keys it needs covers dependent rules.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "binding",
          "name": "Binding onto a constructor",
          "verdict": "declined",
          "why": "It needs reflection or a compiler plugin, and the library ships neither.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "own-parser-set",
          "name": "A set of parsers for configuration alone",
          "verdict": "declined",
          "why": "Configuration and settings would spell one value type in two ways. A key holds the `TextParser` that settings already use.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "optional-key",
          "name": "An optional kind of key, read as `T?`",
          "verdict": "declined",
          "why": "A key whose absence means something has a default that says so, such as `ShardTotal.Recommended`.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An application declares each key as a `ConfigKey`, and a `ConfigSchema` reads them all in one pass.",
            "ref": "plan.md#52-a-read-in-order",
            "excerpt": {
              "ref": "plan.md#52-a-read-in-order",
              "heading": "5.2 A read, in order",
              "paragraph": "`ConfigSchema.read` is one pass on the calling thread:",
              "hash": "150b8837a048"
            }
          },
          {
            "text": "A secret key takes a parser and a default like any other key.",
            "ref": "plan.md#63-key-inputs-values-and-report",
            "excerpt": {
              "ref": "plan.md#63-key-inputs-values-and-report",
              "heading": "6.3 Key, inputs, values and report",
              "paragraph": "`ConfigKey.kt` (s2). Equality is identity, which is what lets `ConfigValues` hand a value back in the key's type.",
              "hash": "5b135102c161"
            }
          },
          {
            "text": "Core ships no type for a key that may be missing.",
            "ref": "plan.md#no-optional-key",
            "excerpt": {
              "ref": "plan.md#no-optional-key",
              "heading": "No optional key",
              "paragraph": "A key whose absence means something gets a default that says so: a sealed type of the application's own, such as `Keyless` and `Keyed(Secret)`. `ConfigKey.secret(name, parser, default)` is there for it.",
              "hash": "bb25a6ee612b"
            }
          },
          {
            "text": "A check across keys runs only when each key it names has a value.",
            "ref": "plan.md#56-checks-across-keys",
            "excerpt": {
              "ref": "plan.md#56-checks-across-keys",
              "heading": "5.6 Checks across keys",
              "paragraph": "`ConfigSchema.checking(vararg keys, rule)` adds a rule over the keys it names. It runs only when each of them has a value, a default included, sees those keys alone and reports through `ConfigReport.problem(key, message)`. An exception that a rule throws leaves `read` as it is: a rule is given values that were already read, so it is a fault in the rule and not in the input.",
              "hash": "fb6f8c994a79"
            }
          },
          {
            "text": "A schema in which one variable would set two keys throws when it is made.",
            "ref": "plan.md#53-names",
            "excerpt": {
              "ref": "plan.md#53-names",
              "heading": "5.3 Names",
              "paragraph": "A key is segments joined by dots, each `[a-z][a-z0-9]*(-[a-z0-9]+)*`. · A prefix is upper-case words joined by single underscores, each `[A-Z][A-Z0-9]*`: `BOT2` is a prefix, `MY_1` and `MY__BOT` are not. · Any other form throws `IllegalArgumentException`. · The mapping, for the prefix `MAGICBOT` and the key `shutdown.cancel-timeout`: the environment variable is `MAGICBOT_SHUTDOWN_CANCEL_TIMEOUT` and the name in a properties file is `magicbot.shutdown.cancel-timeout`. The secret `token` is read from `MAGICBOT_TOKEN_FILE`, then `MAGICBOT_TOKEN`. · Case mapping does not depend on the default …",
              "hash": "471908097e4c"
            }
          }
        ],
        "defense": "A read is one pass on the calling thread and keeps nothing afterwards. The schema is known before it, so a schema that is itself wrong throws while the application starts, and what an operator got wrong comes back in the `Result`. The reader stays Experimental until an application has built against it.",
        "steps": [
          {
            "id": "s2.names",
            "what": "Add `ConfigKey`, with its required, defaulted and secret forms.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigKey.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-key-inputs-values-and-report"
          },
          {
            "id": "s2.inputs",
            "what": "Add what a read is given and what it took.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigInputs.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigValues.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-key-inputs-values-and-report"
          },
          {
            "id": "s2.resolving",
            "what": "Add the checks across keys and what they report to.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigCheck.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigReport.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-resolving"
          },
          {
            "id": "s2.schema",
            "what": "Add `ConfigSchema`, which joins keys, checks and reserved namespaces and reads them.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigSchema.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-schema-and-unknown-names"
          },
          {
            "id": "s2.tests",
            "what": "Test the schema's refusals, the order of the problems, the checks and the typed values.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigSchemaTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          }
        ],
        "tests": [
          "component — `ConfigSchemaTest` (new, 9 cases): colliding keys, the grammar, the order of the problems, the checks and the values by key",
          "component — `ConfigReadTest` (new, shared): a secret key takes a parser and a default",
          "gating — `ConfigGatingTest` (new, shared): an application's problems and the library's come back together"
        ],
        "risks": [
          "A check that throws ends the start with its exception and hides the other problems",
          "A key that a later release adds can meet an application's own key, and joining the two schemas then throws",
          "Two schemas that read one prefix warn of each other's keys"
        ],
        "source": "plan.md §5.2, §5.6, §6.3 to §6.5, §9",
        "link": "plan.md#52-a-read-in-order"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`ConfigKey` was built with its required, defaulted and secret forms, and `ConfigSchema.read` reads every key in one pass on the calling thread. Its result holds every value or one failure with every problem.",
            "state": "as-planned"
          },
          {
            "text": "A secret key was given the same parser and default as any other key. A test reads one into an application's own type, and gets the very default when the secret is not set.",
            "state": "as-planned"
          },
          {
            "text": "No type for a key that may be missing was added: a key is required or has a default.",
            "state": "as-planned"
          },
          {
            "text": "`checking` was built to run a rule only when each key it names has a value, a default included. The rule sees and reports those keys alone, and an exception it throws leaves the read.",
            "state": "as-planned"
          },
          {
            "text": "The schema was made to throw `IllegalArgumentException` when one variable would set two of its keys, two joined schemas and a secret's `_FILE` variable included. The message names both keys and the variable.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigKey.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigInputs.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigValues.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigCheck.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigReport.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigSchema.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigSchemaTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt"
        ],
        "changes": [
          {
            "what": "The KDoc of `ConfigKey` and of `ConfigSchema` each also holds a short example, and says that the type is immutable and how far it is thread-safe. The KDoc of `ConfigValues` also says that the values are immutable.",
            "why": "The example shows how the declaration is used. The rest is a fact of the design.",
            "when": "recorded at stage s7, Proof",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "what": "More test cases than the plan's: `ConfigGatingTest` shows that two keys with one variable, and a key's name outside its grammar, are refused; `ConfigNamesDeterministicTest` lists the names that are accepted and refused; and the case of the copied inputs in `ConfigSchemaTest` also changes the properties map.",
            "why": "Each holds a promise of the KDoc or a path of the code that no planned case met.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          },
          {
            "what": "`ConfigSchemaTest` has a case beyond the plan's: two schemas, each with a check, are joined, and the joined schema still runs both checks.",
            "why": "Quality Review 2 found that no test showed it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          },
          {
            "what": "The case of `ConfigSchemaTest` on two joined schemas now gives one of them a second check, and shows that the joined schema runs all three.",
            "why": "Quality Review 3 found that no test showed it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          }
        ]
      }
    },
    {
      "id": "names-and-sources",
      "group": "Code",
      "name": "Where a value comes from, and under which name",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the library reads the environment, a properties file or a mounted secret file, and no rule says which one wins. No rule maps a key to the name an operator writes in each place.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:65` — `key.txt` in the working directory is the only source",
          "`../architecture.md:46` — the environment wins over the properties file, and the token is never read from the file",
          "`../research/configuration-reader.md:299` — how `Properties` changes a file's text: its encoding, trailing spaces and backslashes"
        ],
        "source": "../research/configuration-reader.md F4",
        "link": "../research/configuration-reader.md#f4-name-mapping-runs-from-the-declared-key-to-the-source-forms-never-the-other-way"
      },
      "options": [
        {
          "id": "forward-names-environment-first",
          "name": "One forward rule from a key to its names under a prefix; the environment first, then the file, then the default",
          "verdict": "accepted",
          "why": "An operator can work out each name from the key. A secret is read from its variable or its `_FILE` form only, and setting both is a problem that names both.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "relaxed-binding",
          "name": "Relaxed binding and camelCase keys",
          "verdict": "declined",
          "why": "Turning camelCase into words loses acronyms, and a second spelling doubles the names that can collide.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "reverse-mapping",
          "name": "A mapping from a variable's name back to its key",
          "verdict": "declined",
          "why": "A variable's name cannot be mapped back exactly, and a declared set never needs it.",
          "source": "../research/configuration-reader.md F4",
          "link": "../research/configuration-reader.md#f4-name-mapping-runs-from-the-declared-key-to-the-source-forms-never-the-other-way"
        },
        {
          "id": "file-form-wins",
          "name": "The `_FILE` form winning silently when both are set",
          "verdict": "declined",
          "why": "An operator needs to hear about an old plain value left beside a mounted secret.",
          "source": "../research/configuration-reader.md §6.8",
          "link": "../research/configuration-reader.md#68-considerations-trade-offs-between-options"
        },
        {
          "id": "blank-is-a-value",
          "name": "A blank value read as a value",
          "verdict": "declined",
          "why": "A variable that a deployment leaves empty would hide the file and the default. Blank means not set.",
          "source": "../research/configuration-reader.md §6.8",
          "link": "../research/configuration-reader.md#68-considerations-trade-offs-between-options"
        },
        {
          "id": "second-source",
          "name": "A reload, a profile, a placeholder or a `.env` file",
          "verdict": "declined",
          "why": "The phase design rules them out. A configuration is read once, before anything runs.",
          "source": "plan.md §4",
          "link": "plan.md#no-second-source-of-values"
        },
        {
          "id": "secret-file-limit",
          "name": "A limit on the size of a secret file",
          "verdict": "declined",
          "why": "A secret file is taken to be small text. An application that needs another rule gives `ConfigInputs` a reading function of its own.",
          "source": "plan.md §3, §4",
          "link": "plan.md#no-limit-on-a-secret-file-and-no-wiping"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A key's name becomes its variable and its property under the prefix by one rule.",
            "ref": "plan.md#53-names",
            "excerpt": {
              "ref": "plan.md#53-names",
              "heading": "5.3 Names",
              "paragraph": "A key is segments joined by dots, each `[a-z][a-z0-9]*(-[a-z0-9]+)*`. · A prefix is upper-case words joined by single underscores, each `[A-Z][A-Z0-9]*`: `BOT2` is a prefix, `MY_1` and `MY__BOT` are not. · Any other form throws `IllegalArgumentException`. · The mapping, for the prefix `MAGICBOT` and the key `shutdown.cancel-timeout`: the environment variable is `MAGICBOT_SHUTDOWN_CANCEL_TIMEOUT` and the name in a properties file is `magicbot.shutdown.cancel-timeout`. The secret `token` is read from `MAGICBOT_TOKEN_FILE`, then `MAGICBOT_TOKEN`. · Case mapping does not depend on the default …",
              "hash": "471908097e4c"
            }
          },
          {
            "text": "The environment wins over the properties file, and the file over the default.",
            "ref": "plan.md#54-resolving-one-key",
            "excerpt": {
              "ref": "plan.md#54-resolving-one-key",
              "heading": "5.4 Resolving one key",
              "paragraph": "\"Holds\" means a text that is not blank.",
              "hash": "5ef7a9b47498"
            }
          },
          {
            "text": "A secret is read from its variable or from the file its `_FILE` variable names, never from the properties file.",
            "ref": "plan.md#54-resolving-one-key",
            "excerpt": {
              "ref": "plan.md#54-resolving-one-key",
              "heading": "5.4 Resolving one key",
              "paragraph": "\"Holds\" means a text that is not blank.",
              "hash": "5ef7a9b47498"
            }
          },
          {
            "text": "Both forms of one secret set at once are a problem.",
            "ref": "plan.md#54-resolving-one-key",
            "excerpt": {
              "ref": "plan.md#54-resolving-one-key",
              "heading": "5.4 Resolving one key",
              "paragraph": "\"Holds\" means a text that is not blank.",
              "hash": "5ef7a9b47498"
            }
          },
          {
            "text": "A blank value counts as not set.",
            "ref": "plan.md#54-resolving-one-key",
            "excerpt": {
              "ref": "plan.md#54-resolving-one-key",
              "heading": "5.4 Resolving one key",
              "paragraph": "\"Holds\" means a text that is not blank.",
              "hash": "5ef7a9b47498"
            }
          },
          {
            "text": "`ConfigProperties` reads the properties file, from a path or from an open reader.",
            "ref": "plan.md#59-files",
            "excerpt": {
              "ref": "plan.md#59-files",
              "heading": "5.9 Files",
              "paragraph": "`SecretFiles.read(path)` reads a UTF-8 file and drops a leading byte-order mark. It is the default of the last parameter of `ConfigInputs`. · A problem never holds the path of a secret file: it is the text of a variable. · `ConfigProperties.read(path)` names its path, which the application chose. A named file that is missing is a failure. · `ConfigProperties.parse(reader)` reads to the end and leaves the reader open. · `parse` and `read` drop a leading byte-order mark, which `Properties` would otherwise keep in the first name.",
              "hash": "20bb84ec21ae"
            }
          }
        ],
        "defense": "The names an operator writes are fixed for good at the first release, so one rule makes them and no name is an exception. The places are tried in one order, and the two forms of a secret are never settled silently. The three inputs are parameters, so an application can give a reading function of its own.",
        "steps": [
          {
            "id": "s2.names",
            "what": "Add the one place where a key becomes a variable and a property.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigNames.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-names"
          },
          {
            "id": "s2.inputs",
            "what": "Add the default function that reads a secret file.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/SecretFiles.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#610-files"
          },
          {
            "id": "s2.resolving",
            "what": "Add the resolving of one key, to a value or to a problem.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/Resolution.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/KeyResolver.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-resolving"
          },
          {
            "id": "s2.tests",
            "what": "Test where a value comes from, how its text is taken and which names a key has.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/ConfigNamesDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s4.properties",
            "what": "Add `ConfigProperties`, which reads a properties file as a map.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigProperties.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#610-files"
          },
          {
            "id": "s4.tests",
            "what": "Test the properties format, and a load with real files and the environment of the process.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigPropertiesTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/config/ConfigFilesIntegrationTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:integrationTest`",
            "link": "plan.md#84-integration-set"
          }
        ],
        "tests": [
          "component — `ConfigReadTest` (new, 11 cases): the order of the places, blank values, trimming and both forms of a secret",
          "component — `ConfigPropertiesTest` (new, 3 cases): Java's properties format, its failures and the open reader",
          "deterministic — `ConfigNamesDeterministicTest` (new, 3 cases): the names of a key in any locale, and the nearest name",
          "integration — `ConfigFilesIntegrationTest` (new, 5 cases): real secret and properties files, and the process's own environment"
        ],
        "risks": [
          "The mapping of names is fixed for good with the first release",
          "On Windows a variable counts letter for letter: one set in lower case is reported missing, with a warning that names it",
          "A secret file is read whole, whatever its size, on the thread that starts the bot"
        ],
        "source": "plan.md §5.3, §5.4, §5.9, §6.2, §6.4, §6.10",
        "link": "plan.md#54-resolving-one-key"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigNames.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/SecretFiles.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/Resolution.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/KeyResolver.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/ConfigNamesDeterministicTest.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigProperties.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigPropertiesTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/config/ConfigFilesIntegrationTest.kt"
        ],
        "statements": [
          {
            "text": "One rule made a key's name its variable and its property under the prefix, in any locale.",
            "state": "as-planned"
          },
          {
            "text": "The environment won over the properties file, and the file over the default.",
            "state": "as-planned"
          },
          {
            "text": "A secret was read from its variable or from the file its `_FILE` variable names. One in the properties file was not taken.",
            "state": "as-planned"
          },
          {
            "text": "Both forms of one secret set at once were a problem that names the two.",
            "state": "as-planned"
          },
          {
            "text": "A blank value counted as not set.",
            "state": "as-planned"
          },
          {
            "text": "`ConfigProperties` was built to read the properties file, from a path or from an open reader, which it leaves open.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `ConfigInputs` and of `ConfigProperties` each also holds a short example. That of `ConfigInputs` also says that the inputs are immutable and how far they are thread-safe, and that the phrase of a reading function's failure must hold neither the path nor the text.",
            "why": "The examples show how the two are called. The rest is a fact of the design.",
            "when": "recorded at stage s7, Proof",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "what": "More test cases than the plan's. `ConfigNamesDeterministicTest` lists the variables that set a key. `ConfigReadTest` has a secret file whose text the parser refuses. `ConfigFilesIntegrationTest` reads a properties file with a broken escape, and the process's environment through `ConfigInputs` of a prefix alone. `ConfigGatingTest` reads a properties text, a broken one and a token in a real file, and shows that a wrong prefix is refused.",
            "why": "Each holds a promise of the KDoc or a path of the code that no planned case met.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          },
          {
            "what": "`ConfigGatingTest` has one more case beyond the plan's: `ConfigProperties.read` reads a properties file from the disk, and a missing file is a problem that names its path.",
            "why": "Quality Review 3 found that the class had no case that reads a properties file.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          }
        ]
      }
    },
    {
      "id": "unknown-keys",
      "group": "Code",
      "name": "Unknown keys under the prefix",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing would tell an operator of a mistyped key. A reader that looks up only the names it knows leaves the typo without a trace: the bot starts with the default, and the operator believes that the setting was taken.",
        "evidence": [
          "`../research/configuration-reader.md:141` — the configuration libraries compared here treat an unknown name in different ways",
          "`../architecture.md:818` — which names under the prefix count as unknown"
        ],
        "source": "../research/configuration-reader.md F5",
        "link": "../research/configuration-reader.md#f5-unknown-key-detection-works-under-a-prefix-and-the-comparable-libraries-default-to-different-severities"
      },
      "options": [
        {
          "id": "warn-never-return",
          "name": "One warning for each unknown name, with the nearest declared name as a hint and never a value",
          "verdict": "accepted",
          "why": "The operator learns of the typo and the bot still starts. A schema can reserve a namespace that another tool owns.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "unknown-is-a-problem",
          "name": "An unknown key returned as a problem",
          "verdict": "declined",
          "why": "A leftover or foreign variable would stop the bot. The phase logs unknown keys and does not return them.",
          "source": "../architecture.md §1.1",
          "link": "../architecture.md#11-what-the-unit-must-achieve"
        },
        {
          "id": "environment-exempt",
          "name": "The environment left out of the search",
          "verdict": "declined",
          "why": "A reader that owns its prefix can tell a stray variable from a foreign one, so it need not skip the source operators use most.",
          "source": "../research/configuration-reader.md F5",
          "link": "../research/configuration-reader.md#f5-unknown-key-detection-works-under-a-prefix-and-the-comparable-libraries-default-to-different-severities"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each name under the prefix that no declared key accounts for is one warning and no problem.",
            "ref": "plan.md#57-unknown-names",
            "excerpt": {
              "ref": "plan.md#57-unknown-names",
              "heading": "5.7 Unknown names",
              "paragraph": "An environment name is under the prefix when it starts with `BOT_` in any case. A file's name is under it when it starts with `bot.`. · A name is known when it is, letter for letter, a declared variable, a declared secret's `_FILE` variable or a declared property. · A name is silenced when it is a reserved namespace or below one. A reserved namespace covers its own name and everything below it, and only silences the warning: a declared key in it is still read. · The rest are warned of, the variables first, then the file's names, each group in sorted order. · The hint is the declared name …",
              "hash": "fb6f354c2faf"
            }
          },
          {
            "text": "The nearest declared name is a hint only within two edits, ignoring case.",
            "ref": "plan.md#57-unknown-names",
            "excerpt": {
              "ref": "plan.md#57-unknown-names",
              "heading": "5.7 Unknown names",
              "paragraph": "An environment name is under the prefix when it starts with `BOT_` in any case. A file's name is under it when it starts with `bot.`. · A name is known when it is, letter for letter, a declared variable, a declared secret's `_FILE` variable or a declared property. · A name is silenced when it is a reserved namespace or below one. A reserved namespace covers its own name and everything below it, and only silences the warning: a declared key in it is still read. · The rest are warned of, the variables first, then the file's names, each group in sorted order. · The hint is the declared name …",
              "hash": "fb6f354c2faf"
            }
          },
          {
            "text": "A reserved namespace silences the warning for its own name and for everything below it.",
            "ref": "plan.md#57-unknown-names",
            "excerpt": {
              "ref": "plan.md#57-unknown-names",
              "heading": "5.7 Unknown names",
              "paragraph": "An environment name is under the prefix when it starts with `BOT_` in any case. A file's name is under it when it starts with `bot.`. · A name is known when it is, letter for letter, a declared variable, a declared secret's `_FILE` variable or a declared property. · A name is silenced when it is a reserved namespace or below one. A reserved namespace covers its own name and everything below it, and only silences the warning: a declared key in it is still read. · The rest are warned of, the variables first, then the file's names, each group in sorted order. · The hint is the declared name …",
              "hash": "fb6f354c2faf"
            }
          }
        ],
        "defense": "A mistyped key has to be seen without stopping the bot, so it is a warning that names what was found and what was probably meant. A secret's name in the properties file is warned of in words of its own, with the variable to set as the hint.",
        "steps": [
          {
            "id": "s2.schema",
            "what": "Add the search for unknown names and for the nearest declared one.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/UnknownNames.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/NearestName.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-schema-and-unknown-names"
          },
          {
            "id": "s2.tests",
            "what": "Test which names are warned of, in which words, with which hint and in which order.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigEventsTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/ConfigNamesDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-component-set"
          }
        ],
        "tests": [
          "component — `ConfigEventsTest` (new, 7 cases, shared with `CoreEvents`): unknown variables and properties, reserved namespaces and the order of the warnings",
          "deterministic — `ConfigNamesDeterministicTest` (new, shared): the nearest name within two edits",
          "gating — `ConfigGatingTest` (new, shared): an unknown name is one warning and no problem"
        ],
        "risks": [
          "A name is logged as it was found, so a value glued to a mistyped name is logged with it"
        ],
        "source": "plan.md §5.7, §6.5, §9",
        "link": "plan.md#57-unknown-names"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "A read was made to log one `config.unknown_key` for each name under the prefix that no declared key accounts for, the variables first and then the properties. None of them is a problem of the read.",
            "state": "as-planned"
          },
          {
            "text": "The hint was built as the closest declared name within two edits, ignoring case, and is left out when none is that close. A secret's name in the properties file has words of its own and the variable to set as its hint.",
            "state": "as-planned"
          },
          {
            "text": "`reserving` was built to silence the warning for a namespace and for everything below it. A test shows that a declared key inside one is still read.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/UnknownNames.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/NearestName.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigSchema.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigSchemaTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigEventsTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/ConfigNamesDeterministicTest.kt"
        ],
        "changes": [
          {
            "what": "More test cases than the plan's: `ConfigGatingTest` shows that a reserved namespace is not warned of, and `ConfigNamesDeterministicTest` lists which variables and which properties are under the prefix.",
            "why": "Each holds a promise of the KDoc or a path of the code that no planned case met.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          },
          {
            "what": "The same new case of `ConfigSchemaTest` shows that a joined schema keeps the reserved namespaces of both: only the name outside them is warned of.",
            "why": "Quality Review 2 found that no test showed it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          }
        ]
      }
    },
    {
      "id": "bot-config",
      "group": "Code",
      "name": "`BotConfig`, its builder and `load`",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "The library has no type for what a bot needs at start-up. The bot runtime (#7) has nothing to take the token, the sharding, the timeouts or the switches from, and no place checks them before a login.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:75` — the earlier bot builds JDA with every intent and no configuration",
          "`../architecture.md:824` — the shape of `BotConfig` and its builder",
          "`../architecture.md:1222` — the bot runtime needs `BotConfig`"
        ],
        "source": "../architecture.md §7.9",
        "link": "../architecture.md#79-configuration"
      },
      "options": [
        {
          "id": "final-class-and-builder",
          "name": "A final class with a private constructor and a `Builder`; `build()` and `load` run the same rules",
          "signature": "BotConfig.load(prefix, environment, properties): Result<BotConfig>",
          "verdict": "accepted",
          "why": "Construction in code and loading share one validation, and a feature release adds a field without breaking a caller.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "data-class-config",
          "name": "A `data class`, or a constructor of defaults",
          "verdict": "declined",
          "why": "`copy` and `componentN` change with every field, and there would be two ways to build and one validation to keep in step.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "introduced-at",
          "name": "A constructor of defaults marked `@IntroducedAt`",
          "verdict": "declined",
          "why": "It leaves two paths to one validation, and what it writes into the ABI dump was never checked.",
          "source": "../research/configuration-reader.md §6.7",
          "link": "../research/configuration-reader.md#67-botconfig"
        },
        {
          "id": "fixed-prefix",
          "name": "A `load` that takes the environment and the file alone",
          "verdict": "declined",
          "why": "An application reads its keys under a prefix of its own, so the prefix is the first parameter.",
          "source": "../architecture.md §11.1",
          "link": "../architecture.md#111-the-parent-architecture"
        },
        {
          "id": "single-library-keys",
          "name": "The library's single keys made public",
          "verdict": "declined",
          "why": "`from` takes only what a read of the whole `BotConfig.keys` holds, so no `BotConfig` exists that breaks a rule. An application's check cannot name `sharding.total`.",
          "source": "plan.md §4, §5.8",
          "link": "plan.md#no-single-keys-of-the-library"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`BotConfig` is a final class with no public constructor.",
            "ref": "plan.md#69-botconfig",
            "excerpt": {
              "ref": "plan.md#69-botconfig",
              "heading": "6.9 `BotConfig`",
              "paragraph": "`BotConfig.kt` (s3). `build()` constructs first and judges the finished copy. `from` uses the constructor without the rules, which a read of `keys` has already applied.",
              "hash": "d6d9984f2af7"
            }
          },
          {
            "text": "An instance of `BotConfig` exists only when every rule holds.",
            "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
            "excerpt": {
              "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
              "heading": "5.8 The bot's twelve keys and their rules",
              "paragraph": "The order of the rows is the schema's order, which is the order of the problems. \"Field\" is the property of `BotConfig` and of `BotConfig.Builder`.",
              "hash": "06840f1e0363"
            }
          },
          {
            "text": "`Builder.build()` and `load` hold a configuration to the same rules.",
            "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
            "excerpt": {
              "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
              "heading": "5.8 The bot's twelve keys and their rules",
              "paragraph": "The order of the rows is the schema's order, which is the order of the problems. \"Field\" is the property of `BotConfig` and of `BotConfig.Builder`.",
              "hash": "06840f1e0363"
            }
          },
          {
            "text": "`load` takes the prefix, the environment and the properties, in that order.",
            "ref": "plan.md#69-botconfig",
            "excerpt": {
              "ref": "plan.md#69-botconfig",
              "heading": "6.9 `BotConfig`",
              "paragraph": "`BotConfig.kt` (s3). `build()` constructs first and judges the finished copy. `from` uses the constructor without the rules, which a read of `keys` has already applied.",
              "hash": "d6d9984f2af7"
            }
          },
          {
            "text": "`load` returns every problem of a configuration in one `Result`.",
            "ref": "plan.md#52-a-read-in-order",
            "excerpt": {
              "ref": "plan.md#52-a-read-in-order",
              "heading": "5.2 A read, in order",
              "paragraph": "`ConfigSchema.read` is one pass on the calling thread:",
              "hash": "150b8837a048"
            }
          }
        ],
        "defense": "A bot can be configured by an operator or in code, and both ways end in the same checked type, so whatever receives a `BotConfig` need not check it again. `load` is Stable Core and names no Experimental type. The class has no `copy` and no `toBuilder`.",
        "steps": [
          {
            "id": "s3.config",
            "what": "Add `BotConfig` with its builder, `load`, `keys` and `from`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfig.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#69-botconfig"
          },
          {
            "id": "s3.tests",
            "what": "Test the defaults, equality, the printed text, the build's rules and the load of each key.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigLoadTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s5.smoke",
            "what": "Add the gating cases of a configuration's promises.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/config/ConfigGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#85-gating-set"
          }
        ],
        "tests": [
          "component — `BotConfigTest` (new, 7 cases): defaults, equality, the masked token and a build's problems",
          "component — `BotConfigLoadTest` (new, 7 cases): each key by each of its names, what it accepts and what it says",
          "gating — `ConfigGatingTest` (new, 7 cases): one failure with every problem, each value from its place, and one set of rules for a load and a build"
        ],
        "risks": [
          "The class, its builder and `load` are fixed for good with the first release",
          "Java cannot call `load`, whose JVM name is mangled by its `Result`"
        ],
        "source": "plan.md §5.8, §5.12, §6.9, §8.2",
        "link": "plan.md#69-botconfig"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfig.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigLoadTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/config/ConfigGatingTest.kt"
        ],
        "statements": [
          {
            "text": "`BotConfig` was built as a final class with no public constructor.",
            "state": "as-planned"
          },
          {
            "text": "`Builder.build()` and `load` gave an instance only when every rule held, and the problems otherwise.",
            "state": "as-planned"
          },
          {
            "text": "Both held a configuration to the same rules, which a gating test compares.",
            "state": "as-planned"
          },
          {
            "text": "`load` took the prefix, the environment and the properties, in that order. With the prefix alone it read the environment of the process.",
            "state": "as-planned"
          },
          {
            "text": "`load` returned every problem of a configuration in one `Result`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `BotConfig`, of its `Builder` and of `BotConfig.keys` each also holds a short example, and that of `Builder` also says that a property takes any value and that `build` is what checks it.",
            "why": "The examples show how each is called. The rest is a fact of the design.",
            "when": "recorded at stage s7, Proof",
            "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "what": "`BotConfigLoadTest` has a case beyond the plan's: `BotConfig.keys` is the same schema at every call.",
            "why": "It holds a promise that no planned case met.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          }
        ]
      }
    },
    {
      "id": "fields-and-rules",
      "group": "Code",
      "name": "The twelve fields, their keys and the start-up rules",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "No key, default or rule exists for the values a bot starts with. Operators will write these keys, so they are fixed for good at the first release. A shard range outside its total, or a timeout of `Infinity`, would be found only when the bot runs.",
        "evidence": [
          "`../consequences.md:49` — the twelve keys and the names they map to are fixed before any release",
          "`../architecture.md:852` — the start-up validations",
          "`../research/configuration-reader.md:188` — Kotlin's duration grammar accepts `Infinity`"
        ],
        "source": "../architecture.md §7.9",
        "link": "../architecture.md#79-configuration"
      },
      "options": [
        {
          "id": "sealed-values-and-names",
          "name": "Sealed values where an absence means something, finite positive durations, and privileged intents held as names",
          "verdict": "accepted",
          "why": "The runtime handles every case of `ShardTotal`, `ShardSelection` and `CommandRegistration`. The intent names are JDA's own, so no table maps them and no JDA type is in the signature.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "intent-enum",
          "name": "An enum of the privileged intents",
          "verdict": "declined",
          "why": "It is a second list to keep equal to JDA's.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "jda-intent-type",
          "name": "JDA's `GatewayIntent` in `BotConfig`",
          "verdict": "declined",
          "why": "It puts a JDA type in a signature that is free of JDA.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "any-positive-timeout",
          "name": "Any finite and positive timeout",
          "verdict": "declined",
          "why": "It would also take a value that no start or stop can use. Each timeout is from 1 ms to 1 day.",
          "source": "plan.md §6.14",
          "link": "plan.md#614-the-dated-note-in-the-phase-design"
        },
        {
          "id": "refusing-constructors",
          "name": "Values that refuse a wrong number as they are made",
          "verdict": "declined",
          "why": "`ShardTotal.Fixed(0)` can be made, and `build()` reports it with every other problem of the configuration.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-the-bots-twelve-keys-and-their-rules"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A bot has twelve keys, each with a default except the token.",
            "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
            "excerpt": {
              "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
              "heading": "5.8 The bot's twelve keys and their rules",
              "paragraph": "The order of the rows is the schema's order, which is the order of the problems. \"Field\" is the property of `BotConfig` and of `BotConfig.Builder`.",
              "hash": "06840f1e0363"
            }
          },
          {
            "text": "Each of the four timeouts is from 1 ms to 1 day.",
            "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
            "excerpt": {
              "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
              "heading": "5.8 The bot's twelve keys and their rules",
              "paragraph": "The order of the rows is the schema's order, which is the order of the problems. \"Field\" is the property of `BotConfig` and of `BotConfig.Builder`.",
              "hash": "06840f1e0363"
            }
          },
          {
            "text": "A shard range needs a fixed total and lies inside it.",
            "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
            "excerpt": {
              "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
              "heading": "5.8 The bot's twelve keys and their rules",
              "paragraph": "The order of the rows is the schema's order, which is the order of the problems. \"Field\" is the property of `BotConfig` and of `BotConfig.Builder`.",
              "hash": "06840f1e0363"
            }
          },
          {
            "text": "The privileged intents are held as JDA's own names.",
            "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
            "excerpt": {
              "ref": "plan.md#58-the-bots-twelve-keys-and-their-rules",
              "heading": "5.8 The bot's twelve keys and their rules",
              "paragraph": "The order of the rows is the schema's order, which is the order of the problems. \"Field\" is the property of `BotConfig` and of `BotConfig.Builder`.",
              "hash": "06840f1e0363"
            }
          }
        ],
        "defense": "`BotConfigRules` holds each rule once, and both the parsers of the keys and `Builder.build()` call it, so the two ways to a `BotConfig` cannot differ. The builder is the one home of the defaults. A value whose absence means something has a named case, so nothing is `null`.",
        "steps": [
          {
            "id": "s3.values",
            "what": "Add the shard, registration and intent values.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ShardTotal.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ShardSelection.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/CommandRegistration.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/PrivilegedIntents.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#67-the-values-of-the-bot"
          },
          {
            "id": "s3.rules",
            "what": "Add the rules, and the twelve keys that read through them.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfigRules.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfigKeys.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#68-rules-and-keys"
          },
          {
            "id": "s3.tests",
            "what": "Test the edges of each rule, and the intent names against JDA's own.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/BotConfigRulesDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/PrivilegedIntentsTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest` and `./gradlew :bottools-core:componentTest`",
            "link": "plan.md#83-deterministic-set"
          }
        ],
        "tests": [
          "deterministic — `BotConfigRulesDeterministicTest` (new, 3 cases): the edges of the timeouts, the range, the total, the token and the intents",
          "component — `PrivilegedIntentsTest` (new, 1 case): each name is JDA's constant",
          "component — `BotConfigLoadTest` (new, shared): what each key accepts and what it says when it refuses"
        ],
        "risks": [
          "The twelve keys are fixed for good with the first release, and a key added later needs a default",
          "The timeouts' defaults are not measured until the bot runtime (#7) does it",
          "A new case of a sealed value breaks a `when` that lists them all"
        ],
        "source": "plan.md §5.8, §6.7, §6.8",
        "link": "plan.md#58-the-bots-twelve-keys-and-their-rules"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The twelve keys were built in one schema. The token is required, and the other eleven take their defaults from the builder.",
            "state": "as-planned"
          },
          {
            "text": "The four timeouts were given one rule, from 1 ms to 1 day, both ends included.",
            "state": "as-planned"
          },
          {
            "text": "A shard range was made a problem beside a recommended total, and beside a fixed one that it does not lie inside, the lower id first. It is judged only when the total itself is valid.",
            "state": "as-planned"
          },
          {
            "text": "`PrivilegedIntents` was given the three names as texts, and a test holds each to JDA's own constant. A list that is read may write them in any ASCII case.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ShardTotal.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ShardSelection.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/CommandRegistration.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/PrivilegedIntents.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfigRules.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfigKeys.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/BotConfigRulesDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/PrivilegedIntentsTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigLoadTest.kt"
        ],
        "changes": [
          {
            "what": "The case of `BotConfigLoadTest` on the shard range also reads each range by its property name, `bot.sharding.range`, beside the variable `BOT_SHARDING_RANGE`.",
            "why": "Quality Review 2 found that no test showed it.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          }
        ]
      }
    },
    {
      "id": "core-events",
      "group": "Code",
      "name": "`CoreEvents`, with `config.loaded` and `config.unknown_key`",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`",
      "gap": {
        "kind": "missing",
        "summary": "Core logs no event of its own. The catalogue type and the emitter have landed, and no catalogue lists core's names. An operator cannot see which keys were read, or from where.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventCatalogue.kt:31` — the type a catalogue extends, with no catalogue in the module's main sources",
          "`README.md:57` — the library logs no event of its own yet",
          "`../architecture.md:922` — the first two names come with this unit"
        ],
        "source": "../architecture.md §7.10",
        "link": "../architecture.md#710-logging-events"
      },
      "options": [
        {
          "id": "two-names-now",
          "name": "A catalogue holding the two names this unit logs; `config.loaded` gives each key and its source, never a value",
          "verdict": "accepted",
          "why": "Each name arrives with the code that logs it, so its fields are settled beside that code.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        },
        {
          "id": "every-name-now",
          "name": "Every event name of the parent design, declared now",
          "verdict": "declined",
          "why": "The operator's table would list events that nothing logs. The runtime's names come with the runtime (#7).",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        },
        {
          "id": "event-names-unique-test",
          "name": "A test that event names are unique across catalogues",
          "verdict": "declined",
          "why": "Core's catalogue is the only one. The test comes with the second.",
          "source": "plan.md §4",
          "link": "plan.md#no-test-that-event-names-are-unique-across-catalogues"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CoreEvents` holds the two names that the reader logs, `config.loaded` and `config.unknown_key`.",
            "ref": "plan.md#510-events-and-the-operators-table",
            "excerpt": {
              "ref": "plan.md#510-events-and-the-operators-table",
              "heading": "5.10 Events and the operator's table",
              "paragraph": "`config.loaded` is logged for a read with problems too. A key without a value is in none of its four lists. · A list is cut at 4096 code points, not at the usual 512 of a text field. · The logger is `com.spartanlabs.bottools.config.ConfigSchema`. · No record holds a value. An unknown name is logged as it was found. · The operator's table is `docs/logging-events.md` (§6.12). A gating test keeps it equal to the code.",
              "hash": "6b67c8adea68"
            }
          },
          {
            "text": "`config.loaded` is logged once for each read, one with problems included.",
            "ref": "plan.md#510-events-and-the-operators-table",
            "excerpt": {
              "ref": "plan.md#510-events-and-the-operators-table",
              "heading": "5.10 Events and the operator's table",
              "paragraph": "`config.loaded` is logged for a read with problems too. A key without a value is in none of its four lists. · A list is cut at 4096 code points, not at the usual 512 of a text field. · The logger is `com.spartanlabs.bottools.config.ConfigSchema`. · No record holds a value. An unknown name is logged as it was found. · The operator's table is `docs/logging-events.md` (§6.12). A gating test keeps it equal to the code.",
              "hash": "6b67c8adea68"
            }
          },
          {
            "text": "`config.loaded` lists the keys by the place each value came from.",
            "ref": "plan.md#510-events-and-the-operators-table",
            "excerpt": {
              "ref": "plan.md#510-events-and-the-operators-table",
              "heading": "5.10 Events and the operator's table",
              "paragraph": "`config.loaded` is logged for a read with problems too. A key without a value is in none of its four lists. · A list is cut at 4096 code points, not at the usual 512 of a text field. · The logger is `com.spartanlabs.bottools.config.ConfigSchema`. · No record holds a value. An unknown name is logged as it was found. · The operator's table is `docs/logging-events.md` (§6.12). A gating test keeps it equal to the code.",
              "hash": "6b67c8adea68"
            }
          },
          {
            "text": "No record holds a value.",
            "ref": "plan.md#510-events-and-the-operators-table",
            "excerpt": {
              "ref": "plan.md#510-events-and-the-operators-table",
              "heading": "5.10 Events and the operator's table",
              "paragraph": "`config.loaded` is logged for a read with problems too. A key without a value is in none of its four lists. · A list is cut at 4096 code points, not at the usual 512 of a text field. · The logger is `com.spartanlabs.bottools.config.ConfigSchema`. · No record holds a value. An unknown name is logged as it was found. · The operator's table is `docs/logging-events.md` (§6.12). A gating test keeps it equal to the code.",
              "hash": "6b67c8adea68"
            }
          }
        ],
        "defense": "An operator can see which keys were set and where each value came from, for a failed read too, and never a value. The two names go into the catalogue type that has landed, so nothing in the logging package changes but the new object.",
        "steps": [
          {
            "id": "s2.schema",
            "what": "Add `CoreEvents` with its two names, which the schema logs.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/CoreEvents.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigSchema.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-coreevents"
          },
          {
            "id": "s2.tests",
            "what": "Test the record of a read, and add `CoreEvents` to the list of the package's public types.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigEventsTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          }
        ],
        "tests": [
          "component — `ConfigEventsTest` (new, 7 cases, shared with the unknown keys): the keys by the place of their values, a read with problems and a long list",
          "component — `LoggingSurfaceTest` (changed, no new case): `CoreEvents` among the public types"
        ],
        "risks": [
          "A list in `config.loaded` ends at 4096 code points, so a very large schema is not listed whole",
          "The first line that kotlin-logging prints to standard output now appears when a bot reads its configuration"
        ],
        "source": "plan.md §5.10, §6.6",
        "link": "plan.md#510-events-and-the-operators-table"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`CoreEvents` was added to the logging package as an Experimental catalogue of the two names, `config.loaded` and `config.unknown_key`.",
            "state": "as-planned"
          },
          {
            "text": "`config.loaded` was made the last record of each read, at INFO. A read with problems logs it too, with their count.",
            "state": "as-planned"
          },
          {
            "text": "One field for each place was built, listing the keys whose value came from there. A place with no key is left out, and a key without a value is in no list.",
            "state": "as-planned"
          },
          {
            "text": "The two records were given the prefix, the names of keys, the count of problems, and an unknown name with its hint, and no value that was read.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/CoreEvents.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/ConfigSchema.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/Resolution.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigEventsTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt"
        ],
        "changes": [
          {
            "what": "`ConfigEventsTest` has a case beyond the plan's: each of the four lists of keys in `config.loaded` is cut at 4096 characters, its mark included.",
            "why": "It holds a path of the code that no planned case met.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#8-the-tests"
          }
        ]
      }
    },
    {
      "id": "configuration-tests",
      "group": "Tests",
      "name": "The configuration tests and the canary",
      "system": "bot-runtime",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "No test covers configuration, since none exists. Nothing shows that a secret stays out of every log record. The capture helper of the logging events is ready for that test.",
        "evidence": [
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/logging/CaptureEvents.kt:23` — the helper that returns every record a block logs",
          "`../architecture.md:939` — what the canary test asserts",
          "`../architecture.md:1204` — acceptance criterion 2 is met in this unit"
        ],
        "source": "../architecture.md §7.10",
        "link": "../architecture.md#710-logging-events"
      },
      "options": [
        {
          "id": "inputs-as-values-and-canary",
          "name": "The reader tested over plain maps, and a canary: a configuration with a sentinel secret, and no captured record that carries it",
          "verdict": "accepted",
          "why": "The environment, the file and the secret files are inputs, so a test needs none of them. The canary looks in every key, value, message and exception text.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        },
        {
          "id": "recording-provider",
          "name": "A second slf4j provider that records",
          "verdict": "declined",
          "why": "slf4j binds one provider, and its choice between two is in effect random.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        },
        {
          "id": "cross-module-test",
          "name": "A test of the package from another module",
          "verdict": "declined",
          "why": "The package has no public inline function, so it is not of the shape that the cross-module compiler defect breaks.",
          "source": "plan.md §4, §5.12",
          "link": "plan.md#no-third-cross-module-test"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The reader is tested over plain maps, with real files only where a file is what is tested.",
            "ref": "plan.md#8-the-tests",
            "excerpt": {
              "ref": "plan.md#8-the-tests",
              "heading": "8. The tests",
              "paragraph": "Tests are under `com.spartanlabs.testing.<set>.bottools.config`; the test of the table is under `com.spartanlabs.testing.gating.bottools.logging`. · Shared support is under `com.spartanlabs.testing.support.bottools.config`. · JUnit 5 through `kotlin.test`, and JUnit's `@TempDir` in the integration class. No test uses MockK; the parsers and reading functions that a test needs are written by hand. Nothing suspends, so no case uses `runTest`. · A class that meets an Experimental declaration opts in to `ExperimentalBotToolsApi`. · Imports follow the repository's region layout, with no wildcard …",
              "hash": "bc94985add95"
            }
          },
          {
            "text": "A test reads a configuration that holds a marked secret and finds the marked text in no record.",
            "ref": "plan.md#86-nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#86-nonfunctional-set",
              "heading": "8.6 Nonfunctional set",
              "paragraph": "`nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt` (3 cases, s5). KDoc: \"Non-functional tests - the privacy of a configuration.\"",
              "hash": "8ef71e1d7285"
            }
          },
          {
            "text": "The change brings 77 test cases in 15 classes, across five test sets.",
            "ref": "plan.md#87-sets-and-counts",
            "excerpt": {
              "ref": "plan.md#87-sets-and-counts",
              "heading": "8.7 Sets and counts",
              "paragraph": "Sets this change does not use. End-to-end: no application journey exists. User acceptance: nothing here is seen by a person who uses a bot.",
              "hash": "c3bf1c0a2158"
            }
          }
        ],
        "defense": "Each promise of a configuration has a gating case, and the detail is in the set that fits it. The environment, the properties and the secret files are inputs, so real files and the process's own environment are left to the five integration cases. No test uses a mock.",
        "steps": [
          {
            "id": "s2.tests",
            "what": "Add the shared helper that takes the problems out of a failed read.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/config/ConfigFailures.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-shared-support"
          },
          {
            "id": "s4.build",
            "what": "Give the tests' process one variable of its own.",
            "files": [
              "bottools-core/build.gradle.kts"
            ],
            "check": "`./gradlew :bottools-core:integrationTest`",
            "link": "plan.md#611-the-build-file"
          },
          {
            "id": "s5.privacy",
            "what": "Add the test that looks for a marked secret in every record, failure and printed text.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          },
          {
            "id": "s7.sets",
            "what": "Run each set's task, so that a class in the wrong package shows.",
            "files": [],
            "check": "each new class has a result file under its set",
            "link": "plan.md#88-what-to-run"
          }
        ],
        "tests": [
          "nonfunctional — `ConfigPrivacyNonFunctionalTest` (new, 3 cases): fourteen reads with a marked text, and no record, failure or printed text that holds it",
          "gating — `ConfigGatingTest` (new, 7 cases): each promise of a configuration once"
        ],
        "risks": [
          "Two tests need Gradle's test task: outside it the table's folder and the variable are missing, and each fails with a message that says so",
          "That an application follows the advice of `Secret`'s KDoc is not tested"
        ],
        "source": "plan.md §6.11, §8",
        "link": "plan.md#8-the-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/config/ConfigFailures.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/SecretTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigFailureTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigSchemaTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigEventsTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigLoadTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/PrivilegedIntentsTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigPropertiesTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/ConfigNamesDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/BotConfigRulesDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/config/ConfigFilesIntegrationTest.kt",
          "bottools-core/build.gradle.kts",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/config/ConfigGatingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/LoggingEventsTableGatingTest.kt"
        ],
        "statements": [
          {
            "text": "The reader was tested over plain maps. Real secret and properties files are read by five integration cases and two gating cases, where the file is what is tested.",
            "state": "as-planned"
          },
          {
            "text": "Fourteen reads were each given a marked text, and the test found it in no record, no failure and no printed text.",
            "state": "as-planned"
          },
          {
            "text": "The change brought 94 test cases in the 15 planned classes, 17 more than planned: 15 in the gating set, 59 in the component set, 10 in the deterministic set, 7 in the integration set and 3 in the nonfunctional set. The module's `test` task passed with 780 tests in 109 classes.",
            "state": "amended",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "excerpt": {
              "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
              "heading": "More test cases than the plan lists",
              "paragraph": "Departs from: · plan §8.2 to §8.5, the cases of nine classes, and plan §8.7, their counts; · plan §8, by which only the integration class uses JUnit's `@TempDir`. · As built: the seventeen further cases: · in `ConfigGatingTest`, the last two with `@TempDir`: · `a reserved namespace is not warned of`; · `a schema with two keys of one variable, and a name outside its grammar, are refused`, with a prefix outside its form; · `a properties text is read by name, and a broken escape in it is a problem`; · `a properties file is read by name, and a missing one is a problem`; · `a secret's file is read …",
              "hash": "b5aeae578736"
            }
          }
        ],
        "changes": [
          {
            "what": "Thirteen test cases were added beyond the plan: four each in `ConfigGatingTest` and `ConfigNamesDeterministicTest`, two in `ConfigFilesIntegrationTest`, and one each in `ConfigReadTest`, `ConfigEventsTest` and `BotConfigLoadTest`. A case of `ConfigSchemaTest` checks more. `ConfigGatingTest` uses JUnit's `@TempDir`, which the plan has in the integration class only.",
            "why": "Quality Review 1 found gaps in the tests. Each case holds a promise of the KDoc or a path of the code that no planned case met.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#87-sets-and-counts"
          },
          {
            "what": "One more test case was added beyond the plan, in `ConfigSchemaTest`: a schema keeps the checks and the reserved namespaces of what it is made from. The case of `BotConfigLoadTest` on the shard range checks more.",
            "why": "Quality Review 2 found that no test showed either.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#87-sets-and-counts"
          },
          {
            "what": "One more test case was added beyond the plan, in `ConfigGatingTest`: a properties file is read from the disk, and a missing one is a problem. The case of `ConfigSchemaTest` on joined schemas checks more.",
            "why": "Quality Review 3 found that these two were missing.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#more-test-cases-than-the-plan-lists",
            "link": "plan.md#87-sets-and-counts"
          }
        ]
      }
    },
    {
      "id": "events-table",
      "group": "Documents",
      "name": "The operator's table of events",
      "system": "logging-events",
      "where": "`docs/`",
      "gap": {
        "kind": "missing",
        "summary": "No document tells an operator which events the library logs, at which level and with which fields. A table kept by hand would drift from the code.",
        "evidence": [
          "`../architecture.md:934` — the operator's catalogue is a table in `docs/`, kept equal to the code",
          "`../68-logging-events/consequences.md:218` — the table and its drift test were left to this unit"
        ],
        "source": "../architecture.md §7.10",
        "link": "../architecture.md#710-logging-events"
      },
      "options": [
        {
          "id": "table-with-drift-test",
          "name": "A table in `docs/`, with a test that fails when it differs from `CoreEvents`",
          "verdict": "accepted",
          "why": "The operator reads one page, and the build notices the first difference.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`docs/logging-events.md` lists each event with its level, when it is logged and its fields.",
            "ref": "plan.md#612-the-events-table",
            "excerpt": {
              "ref": "plan.md#612-the-events-table",
              "heading": "6.12 The events table",
              "paragraph": "`docs/logging-events.md` (s5), the whole file. `LoggingEventsTableGatingTest` reads the rows under the headings that start with `| Event |` and `| Field |`, so both headings and the code marks around the names matter.",
              "hash": "07f19eafa37c"
            }
          },
          {
            "text": "A gating test logs every event and compares the names, levels and fields with the table.",
            "ref": "plan.md#85-gating-set",
            "excerpt": {
              "ref": "plan.md#85-gating-set",
              "heading": "8.5 Gating set",
              "paragraph": "Two classes, 10 cases.",
              "hash": "08ab6e6a391a"
            }
          }
        ],
        "defense": "The table is what an operator reads, so it is a document and not generated output. A test holds it to the code by logging every event, so a new event without a row, or a row without an event, fails the build.",
        "steps": [
          {
            "id": "s5.table",
            "what": "Write the table and the test that compares it with what the code logs.",
            "files": [
              "docs/logging-events.md",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/LoggingEventsTableGatingTest.kt",
              "bottools-core/build.gradle.kts"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#612-the-events-table"
          },
          {
            "id": "s7.scripts",
            "what": "Run build-logic's test that reads every module's build file, since the table becomes an input of the test tasks there.",
            "files": [],
            "check": "`./gradlew -p build-logic gatingTest --tests …RootScriptsAgreementGatingTest`",
            "link": "plan.md#88-what-to-run"
          }
        ],
        "tests": [
          "gating — `LoggingEventsTableGatingTest` (new, 3 cases): the names, levels and fields of the table against the logged events",
          "gating — `RootScriptsAgreementGatingTest` of build-logic (unchanged, run again): it reads the changed build file"
        ],
        "risks": [
          "When an event is logged and what a field means are prose, which no test reads",
          "The test finds the table by the headings of its columns, so they have to stay as they are"
        ],
        "source": "plan.md §5.10, §6.11, §6.12, §8.5",
        "link": "plan.md#612-the-events-table"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "docs/logging-events.md",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/LoggingEventsTableGatingTest.kt",
          "bottools-core/build.gradle.kts"
        ],
        "statements": [
          {
            "text": "`docs/logging-events.md` was written with the two events, each with its level, when it is logged and its fields.",
            "state": "as-planned"
          },
          {
            "text": "A gating test was added that logs every event and compares the names, levels and fields with the table. The table is an input of the module's test tasks, so a change to it runs them again.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "bot-runtime",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Neither document says how a bot is configured. The README's list of what `bottools-core` holds has no configuration, and its line that the library logs no event of its own becomes false with this change.",
        "evidence": [
          "`README.md:20` — what `bottools-core` holds today",
          "`README.md:57` — the line that this change makes false",
          "`../architecture.md:1211` — every unit updates both files for what it adds"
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
            "text": "The README gains a section on configuring a bot, with the twelve keys and an application's own keys.",
            "ref": "plan.md#613-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#613-readme-changelog-and-contributing",
              "heading": "6.13 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows and a consumer configures a bot with it.",
              "hash": "b743198c5ef4"
            }
          },
          {
            "text": "The README advises an application to keep its keys under a namespace of its own.",
            "ref": "plan.md#613-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#613-readme-changelog-and-contributing",
              "heading": "6.13 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows and a consumer configures a bot with it.",
              "hash": "b743198c5ef4"
            }
          },
          {
            "text": "The changelog gains two entries, one for the configuration and one for the events.",
            "ref": "plan.md#613-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#613-readme-changelog-and-contributing",
              "heading": "6.13 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows and a consumer configures a bot with it.",
              "hash": "b743198c5ef4"
            }
          },
          {
            "text": "CONTRIBUTING says that an event of `CoreEvents` has a row in the table of events.",
            "ref": "plan.md#613-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#613-readme-changelog-and-contributing",
              "heading": "6.13 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows and a consumer configures a bot with it.",
              "hash": "b743198c5ef4"
            }
          }
        ],
        "defense": "What the module holds grows, and a consumer configures a bot with it, so the README shows how. The README's line that the library logs no event of its own becomes false and goes. CONTRIBUTING takes the rule on named events, because a new event now needs a row in the table.",
        "steps": [
          {
            "id": "s6.documents",
            "what": "Update the three documents with the text the plan gives.",
            "files": [
              "README.md",
              "CHANGELOG.md",
              "CONTRIBUTING.md"
            ],
            "check": "read against the plan's text",
            "link": "plan.md#613-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [
          "How the documents and the table read is not tested",
          "The advice to keep an application's keys under a namespace of its own is enforced by nothing"
        ],
        "source": "plan.md §6.13, §8.9",
        "link": "plan.md#613-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The README gained a section on configuring a bot, with the twelve keys and an application's own keys.",
            "state": "as-planned"
          },
          {
            "text": "The README advised an application to keep its keys under a namespace of its own.",
            "state": "as-planned"
          },
          {
            "text": "The changelog gained two entries, one for the configuration and one for the events.",
            "state": "as-planned"
          },
          {
            "text": "CONTRIBUTING said that an event of `CoreEvents` has a row in the table of events. Its table of modules named the configuration too.",
            "state": "as-planned"
          }
        ],
        "files": [
          "README.md",
          "CHANGELOG.md",
          "CONTRIBUTING.md"
        ],
        "changes": [
          {
            "what": "The README says that a problem never comes with the text read for a key, where the plan's text says with a value that was read.",
            "why": "It says the same as the KDoc of `ConfigFailure`: what was expected can follow from the value of another key.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#what-the-documentation-says-a-problem-never-holds",
            "link": "plan.md#613-readme-changelog-and-contributing"
          },
          {
            "what": "The changelog's entry on the configuration says that a problem never comes with the text read for a key, where the plan's text says never with a value.",
            "why": "It says the same as the README and the KDoc of `ConfigFailure`: what was expected can follow from the value of another key.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#what-the-documentation-says-a-problem-never-holds",
            "link": "plan.md#613-readme-changelog-and-contributing"
          }
        ]
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "bot-runtime",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The dump of the module's public API holds no `config` package. `Secret`, `BotConfig` and the failure are Stable Core, so the build's check fails until the dump is regenerated.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:10` — the dump goes from the markers to the `failure` package, with no `config` package in the file",
          "`../architecture.md:1079` — `BotConfig`, its builder and `load` are Stable Core",
          "`../architecture.md:1082` — the reader is Experimental, and the dump leaves Experimental declarations out"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-regenerated",
          "name": "The dump regenerated with this change, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "why": "The new Stable Core declarations are recorded where a review sees them. No module's version changes in this phase.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The ABI dump gains 138 lines for the Stable Core part, and no line of it changes.",
            "ref": "plan.md#615-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#615-the-abi-dump-and-the-version",
              "heading": "6.15 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` is regenerated, never edited by hand. It grows from 631 to 653 lines in s1 and to 769 lines in s3. No landed line changes. The package's classes go in after line 9, between the annotations and `failure/BotToolsException`, and the validator sorts them by name, so the classes of s3 stand around those of s1. Each class ends with `}` and an empty line.",
              "hash": "50f094f12d5c"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#615-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#615-the-abi-dump-and-the-version",
              "heading": "6.15 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` is regenerated, never edited by hand. It grows from 631 to 653 lines in s1 and to 769 lines in s3. No landed line changes. The package's classes go in after line 9, between the annotations and `failure/BotToolsException`, and the validator sorts them by name, so the classes of s3 stand around those of s1. Each class ends with `}` and an empty line.",
              "hash": "50f094f12d5c"
            }
          }
        ],
        "defense": "The dump is the record of what is promised, so it is regenerated in the two stages that add Stable Core declarations and read before it is kept. The Experimental reader and `CoreEvents` stay out of it. The change only adds, and nothing is published.",
        "steps": [
          {
            "id": "s1.dump",
            "what": "Regenerate the dump with the secret and the failure, from 631 to 653 lines.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, and the change reviewed",
            "link": "plan.md#615-the-abi-dump-and-the-version"
          },
          {
            "id": "s3.dump",
            "what": "Regenerate it with the bot's configuration, to 769 lines.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, and the change reviewed",
            "link": "plan.md#615-the-abi-dump-and-the-version"
          },
          {
            "id": "s7.core",
            "what": "Check the module, the dump against the code included.",
            "files": [],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#88-what-to-run"
          },
          {
            "id": "s7.reference",
            "what": "Check the umbrella's jars and the aggregated API reference.",
            "files": [],
            "check": "`./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate`",
            "link": "plan.md#88-what-to-run"
          }
        ],
        "tests": [],
        "risks": [
          "The compiler is a release candidate: the dump is regenerated if the move to Kotlin 2.5.0 changes a generated name"
        ],
        "source": "plan.md §6.15, §8.8, §9",
        "link": "plan.md#615-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/api/bottools-core.api"
        ],
        "statements": [
          {
            "text": "The ABI dump grew by 138 lines for the Stable Core part, from 631 to 769, and no landed line changed. The module's check passed with it.",
            "state": "as-planned"
          },
          {
            "text": "The version was left at `1.0.0-SNAPSHOT`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "runtime-use",
      "group": "Left for later",
      "name": "What the bot runtime does with the configuration",
      "system": "bot-runtime",
      "where": "the bot runtime",
      "gap": {
        "kind": "missing",
        "summary": "No code starts a bot from a `BotConfig`, maps its intent names to JDA, or falls back to mention mode when message content is not allowed. This unit gives the runtime its input and builds none of these.",
        "evidence": [
          "`../architecture.md:855` — the missing intent is a start-up warning of the runtime, never a configuration problem",
          "`../architecture.md:1047` — `BotConfig` and `Secret` take over from `key.txt` when the runtime replaces the earlier `Bot`"
        ],
        "source": "../architecture.md §7.9",
        "link": "../architecture.md#79-configuration"
      },
      "options": [
        {
          "id": "left-to-the-runtime",
          "name": "The intent mapping, the fall back and the end of `key.txt` left to the bot runtime (#7)",
          "verdict": "accepted",
          "why": "They depend on what the bot registers and on JDA, and `BotConfig` knows neither.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "library-prints-problems",
          "name": "The library printing the problems and choosing the exit code",
          "verdict": "declined",
          "why": "Both belong to the application, MagicBot first (MagicBot#2). The library returns the failure, whose message can be shown as it is.",
          "source": "plan.md §4",
          "link": "plan.md#no-use-of-the-configuration"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "What a bot does with the configuration is left to the bot runtime (#7), because it needs JDA and what the bot registers.",
            "ref": "plan.md#no-use-of-the-configuration",
            "excerpt": {
              "ref": "plan.md#no-use-of-the-configuration",
              "heading": "No use of the configuration",
              "paragraph": "Building the shard manager, registering commands, mapping an intent's name to JDA, warning when the bare prefix lacks `MESSAGE_CONTENT` and falling back to mention mode belong to the bot runtime (#7). Printing the problems and choosing the exit code belong to the application (MagicBot#2).",
              "hash": "d40517814ed6"
            }
          }
        ],
        "defense": "The configuration is a value that names no JDA type, and acting on it needs JDA and what the bot registers. The runtime also measures the four timeouts, whose defaults it may change without changing a signature.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until the runtime is built, no built code reads a `BotConfig`"
        ],
        "source": "plan.md §3, §4",
        "link": "plan.md#no-use-of-the-configuration"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No use of the configuration was added: `BotConfig` names no JDA type, and no built code outside its own package takes one. Starting a bot from it, the intent mapping, the fall back to mention mode and the measuring of the four timeouts stay with the bot runtime (#7).",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "5d799a4113bf"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.config`. `Secret`, the failure, and `BotConfig` with its builder, its values and `load` are Stable Core. The reader beneath them and `CoreEvents` are Experimental. The ABI dump grows from 631 to 769 lines and no line of it changes. The library logs its first two events, and no dependency is added. Nothing is published and the version stays at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the configuration reaches consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "bot-runtime",
        "effect": "additive",
        "summary": "Its public API gains the package `config`, and its ABI dump 138 lines. It asks for no new dependency. `BotConfig.load` needs no opt-in, and the reader does.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "system": "bot-runtime",
        "effect": "additive",
        "summary": "The umbrella's sources and javadoc jars gain the new files, and the aggregated reference on the project site gains the package's page at the next deployment.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Operators of a bot",
        "kind": "operator",
        "system": "logging-events",
        "effect": "additive",
        "summary": "A read of a configuration writes one record at INFO, and one at WARN for each unknown name. The first line that kotlin-logging prints to standard output appears then. `docs/logging-events.md` lists the events.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The module's check",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`:bottools-core:check` gains 94 test cases, none of them heavy. The test tasks take the events table as an input, so an edit of it runs core's tests again.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The bot runtime (#7)",
        "kind": "system",
        "system": "bot-runtime",
        "effect": "additive",
        "summary": "It is the first code that uses a `BotConfig`, and it adds its own events to `CoreEvents`. It then waits for the command model (#5) only.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The phase (#4)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "This is the last of its nine sub-issues, and it meets the second of its two acceptance criteria.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "MagicBot",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Its skeleton (MagicBot#2) is the first application expected to build against the reader. It waits for #6, #7 and #8 as well.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The command model (#5), the SQLite storage (#6) and WebTools",
        "kind": "system",
        "system": null,
        "effect": "none",
        "summary": "They need nothing from this change.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "An application that declares keys of its own",
        "need": "required",
        "system": "bot-runtime",
        "summary": "Opt in to `ExperimentalBotToolsApi`. `BotConfig.load` alone needs no opt-in.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "An application with its own keys beside the library's",
        "need": "optional",
        "system": "bot-runtime",
        "summary": "Keep them under a namespace of its own, so that a key added by a later release cannot meet one of them, and read both schemas in one read.",
        "link": "consequences.md#5-known-gaps"
      },
      {
        "who": "An application that parses a secret into a type of its own",
        "need": "required",
        "system": "bot-runtime",
        "summary": "Keep the text out of the parser's phrase and out of what the type prints. `Secret` cannot protect either, and nothing checks it.",
        "link": "consequences.md#5-known-gaps"
      },
      {
        "who": "Whoever adds an event to `CoreEvents`",
        "need": "required",
        "system": "logging-events",
        "summary": "Give it a row in `docs/logging-events.md` and a record of it in `LoggingEventsTableGatingTest`. Without either, that test fails.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The earlier bot under `legacy/`",
        "need": "none",
        "system": "bot-runtime",
        "summary": "`Bot.kt` still reads its token from `key.txt` and does not change. The bot runtime (#7) takes a `BotConfig` in its place, and the file leaves with the folder in Phase 17 (#16).",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "`Secret`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "A text that must not be shown, such as a token. It prints as `Secret(***)`, and `expose()` is the only way to its text. Two secrets are equal only when every character of their texts is the same.",
        "link": "plan.md#61-secret-configproblem-configfailure"
      },
      {
        "surface": "`ConfigFailure` and `ConfigProblem`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "Every problem of a read in one failure, whose message can be shown to an operator: it never holds the text read for a key, and what it expected can follow from another key's value. Their constructors are internal: an application adds a problem through a check.",
        "link": "plan.md#61-secret-configproblem-configfailure"
      },
      {
        "surface": "`BotConfig` and `BotConfig.Builder`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "What a bot is started with, in twelve fields of which only the token has no default. `build()` returns every broken rule in one `Result`.",
        "link": "plan.md#69-botconfig"
      },
      {
        "surface": "`BotConfig.load`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "Reads a bot's configuration under a prefix, from the environment and a map of properties, and returns it or one `ConfigFailure`. A prefix outside its form throws `IllegalArgumentException`.",
        "link": "plan.md#69-botconfig"
      },
      {
        "surface": "`ShardTotal`, `ShardSelection` and `CommandRegistration`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "Sealed values, each with a named case for what is not set. A new case would break a `when` that lists them all.",
        "link": "plan.md#67-the-values-of-the-bot"
      },
      {
        "surface": "`PrivilegedIntents`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "The names of the three privileged intents, as JDA spells them.",
        "link": "plan.md#67-the-values-of-the-bot"
      },
      {
        "surface": "`ConfigKey` and `ConfigSchema`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "An application's own keys, the checks across them and its reserved namespaces, read in one pass. Behind `@ExperimentalBotToolsApi`.",
        "link": "plan.md#65-schema-and-unknown-names"
      },
      {
        "surface": "`ConfigInputs`, `ConfigValues` and `ConfigReport`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "What a read is given, what it took and what a check reports to. Behind `@ExperimentalBotToolsApi`.",
        "link": "plan.md#63-key-inputs-values-and-report"
      },
      {
        "surface": "`ConfigProperties`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "A properties file, or an open reader, as a map of names and texts. A text that is missing, cannot be read or holds a broken escape is a problem. Behind `@ExperimentalBotToolsApi`.",
        "link": "plan.md#610-files"
      },
      {
        "surface": "`BotConfig.keys` and `BotConfig.from`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "The library's schema, to be joined with an application's own, and the configuration out of that one read. Behind `@ExperimentalBotToolsApi`.",
        "link": "plan.md#69-botconfig"
      },
      {
        "surface": "`CoreEvents`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "logging-events",
        "summary": "The names of core's own events: `config.loaded` and `config.unknown_key`. It joins the package `logging`, behind `@ExperimentalBotToolsApi`.",
        "link": "plan.md#66-coreevents"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "what": "The module's check gains 94 test cases, 17 more than the plan's 77.",
        "why": "Three Quality Reviews found gaps in the tests: 13 cases were added for the first, and one each for the second and the third. Two more hold the two fixes made after them.",
        "when": "at the Corrections, answering Quality Reviews 1, 2 and 3, and with the two fixes after them",
        "entry": "downstream.3",
        "system": null,
        "ref": "final-implementation.md#more-test-cases-than-the-plan-lists"
      },
      {
        "what": "Two secrets are equal only when their texts are the same character for character, unpaired surrogates included.",
        "why": "The plan compared the UTF-8 bytes, by which two malformed texts could be equal. The API reference promises equality for the same text only.",
        "entry": "api.0",
        "ref": "final-implementation.md#two-secrets-are-compared-by-their-characters",
        "when": "#72 landing",
        "system": "bot-runtime"
      },
      {
        "what": "An `IllegalArgumentException` that a caller's own `Reader` throws is the problem of a text that cannot be read, not of a broken escape.",
        "why": "A problem that names a broken escape sends the operator to look for one, and there is none when the reader failed.",
        "entry": "api.8",
        "ref": "final-implementation.md#a-properties-text-is-read-whole-before-it-is-parsed",
        "when": "#72 landing",
        "system": "bot-runtime"
      },
      {
        "what": "The documentation promises that a problem never holds the text read for a key, and says that what was expected can follow from the value of another key.",
        "why": "The plan promised no value that was read, but the problem of a shard range outside its total states the highest shard id, which follows from the total.",
        "entry": "api.1",
        "ref": "final-implementation.md#what-the-documentation-says-a-problem-never-holds",
        "when": "#72 landing",
        "system": "bot-runtime"
      },
      {
        "what": "The API reference says what blocks and on which thread, what is immutable and how far it is thread-safe. That of `Secret` promises nothing about how long a comparison takes and names no method.",
        "why": "A consumer reads the API reference without the plan, so what a caller meets stands there.",
        "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text",
        "when": "#72 landing",
        "system": "bot-runtime"
      }
    ],
    "dump": {
      "computed": {
        "base": "29de98e",
        "merge": "9af37da",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 631,
            "classes": 70,
            "members": 421
          },
          "after": {
            "lines": 769,
            "classes": 86,
            "members": 511
          },
          "classes": {
            "added": [
              "BotConfig",
              "BotConfig$Builder",
              "BotConfig$Companion",
              "CommandRegistration",
              "CommandRegistration$Global",
              "CommandRegistration$Guild",
              "ConfigFailure",
              "ConfigProblem",
              "PrivilegedIntents",
              "Secret",
              "ShardSelection",
              "ShardSelection$All",
              "ShardSelection$Range",
              "ShardTotal",
              "ShardTotal$Fixed",
              "ShardTotal$Recommended"
            ],
            "removed": []
          },
          "members": {
            "added": 90,
            "removed": []
          },
          "addedKinds": {
            "final": 5,
            "nested": 8,
            "interface": 3
          },
          "seams": [
            {
              "name": "CommandRegistration",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "CommandRegistration.Global",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "CommandRegistration.Guild",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [
                "BotConfig.Builder.setCommandRegistration"
              ],
              "returnedBy": [
                "BotConfig.getCommandRegistration",
                "BotConfig.Builder.getCommandRegistration"
              ]
            },
            {
              "name": "ShardSelection",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "ShardSelection.All",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "ShardSelection.Range",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [
                "BotConfig.Builder.setShardSelection"
              ],
              "returnedBy": [
                "BotConfig.getShardSelection",
                "BotConfig.Builder.getShardSelection"
              ]
            },
            {
              "name": "ShardTotal",
              "kind": "interface",
              "members": 0,
              "implementations": [
                {
                  "name": "ShardTotal.Fixed",
                  "nested": true,
                  "isNew": true
                },
                {
                  "name": "ShardTotal.Recommended",
                  "nested": true,
                  "isNew": true
                }
              ],
              "takenBy": [
                "BotConfig.Builder.setShardTotal"
              ],
              "returnedBy": [
                "BotConfig.getShardTotal",
                "BotConfig.Builder.getShardTotal"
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
    "updated": "2026-12-25T19:11:17Z",
    "added": [
      {
        "class": "SecretTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/SecretTest.kt",
        "tests": 4,
        "stage": "s1",
        "rows": [
          "secret",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "ConfigFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigFailureTest.kt",
        "tests": 4,
        "stage": "s1",
        "rows": [
          "config-failure",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "ConfigSchemaTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigSchemaTest.kt",
        "tests": 10,
        "stage": "Quality Review 3 fixes",
        "rows": [
          "declared-keys",
          "unknown-keys",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-25T19:10:53Z"
        }
      },
      {
        "class": "ConfigReadTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt",
        "tests": 12,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "declared-keys",
          "names-and-sources",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "ConfigEventsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigEventsTest.kt",
        "tests": 8,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "unknown-keys",
          "core-events",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "ConfigNamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/ConfigNamesDeterministicTest.kt",
        "tests": 7,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "declared-keys",
          "names-and-sources",
          "unknown-keys",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "BotConfigTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigTest.kt",
        "tests": 7,
        "stage": "s3",
        "rows": [
          "bot-config",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "BotConfigLoadTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigLoadTest.kt",
        "tests": 8,
        "stage": "Quality Review 2 fixes",
        "rows": [
          "bot-config",
          "fields-and-rules",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "PrivilegedIntentsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/PrivilegedIntentsTest.kt",
        "tests": 1,
        "stage": "s3",
        "rows": [
          "fields-and-rules",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "BotConfigRulesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/BotConfigRulesDeterministicTest.kt",
        "tests": 3,
        "stage": "s3",
        "rows": [
          "fields-and-rules",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "ConfigPropertiesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigPropertiesTest.kt",
        "tests": 3,
        "stage": "s4",
        "rows": [
          "names-and-sources",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "ConfigFilesIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/config/ConfigFilesIntegrationTest.kt",
        "tests": 7,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "names-and-sources",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "LoggingEventsTableGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/LoggingEventsTableGatingTest.kt",
        "tests": 3,
        "stage": "s5",
        "rows": [
          "events-table",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      },
      {
        "class": "ConfigGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/config/ConfigGatingTest.kt",
        "tests": 12,
        "stage": "Quality Review 3 fixes",
        "rows": [
          "config-failure",
          "declared-keys",
          "names-and-sources",
          "unknown-keys",
          "bot-config",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-25T19:10:53Z"
        }
      },
      {
        "class": "ConfigPrivacyNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt",
        "tests": 3,
        "stage": "s5",
        "rows": [
          "secret",
          "config-failure",
          "configuration-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        }
      }
    ],
    "amended": [
      {
        "class": "LoggingSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt",
        "tests": 4,
        "stage": "s2",
        "rows": [
          "core-events"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/IdsTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstantTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventCatalogueTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventFieldsTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventLogTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/DataSetNameTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/ErasureReportTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemorySubscriptionStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryUserDataEraserTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StorageExceptionTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePagesTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingAccountLinkStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingGuildSettingStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingJobStateStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingPluginKvStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingSubscriptionStoreTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingUserDataEraserTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsBooleanTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsDurationTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsEnumerationTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsFailureTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsIdsTest.kt",
        "rows": []
      },
      {
        "class": "TextCodecsListTest",
        "module": "bottools-core",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsRoundTripTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsSurfaceTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsTextTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsWholeNumberTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/IdsDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/LogTextDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/ErasureReportDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/PageLimitDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/RecordedTimeDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/CodecSupportDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsBooleanDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsDurationDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsEnumerationDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsIdsDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsPhrasesDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsTextDeterministicTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsWholeNumberDeterministicTest.kt",
        "rows": []
      },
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/IdsGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/EventLogGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/setting/SettingGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
        "rows": []
      },
      {
        "class": "TextCodecsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/id/IdsJdaIntegrationTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/JdaKtxLinkageTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/text/TextCodecsJdaIntegrationTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt",
        "rows": []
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
          "at": "2026-12-25T19:10:12Z"
        },
        "path": "bottools-stats/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/SerializationLinkageTest.kt",
        "rows": []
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
    "asOf": "2026-12-25",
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 71,
        "title": "Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
      "issue": 7,
      "note": "what a bot does with its configuration, and the measuring of the four timeouts"
    },
    {
      "issue": 2,
      "repo": "SpartanLaboratories/MagicBot",
      "note": "printing the problems and choosing the exit code, as each application does; the first application expected to build against the reader"
    },
    {
      "name": "The graduation of the reader and of the events from Experimental",
      "note": "once an application has built against them; it adds the reader and `CoreEvents` to the ABI dump"
    },
    {
      "name": "A test that event names are unique across catalogues",
      "note": "left by #68 and still open; the change that adds the second catalogue brings it"
    },
    {
      "name": "The event-capture helper in core's test fixtures",
      "note": "left by #68 and still open; the first module outside core that asserts an event moves it"
    },
    {
      "name": "`mapFailure`",
      "note": "left by #64 and still open; the change that brings the second call site adds it"
    },
    {
      "name": "The dump on Kotlin 2.5.0",
      "note": "regenerated if the move changes a generated name; due before the first release"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The three links to the as-built record's section on what a problem never holds, two in the outcome of `config-failure` and one in that of `readme-changelog`, name the section by its new heading, \"What the documentation says a problem never holds\".",
        "when": "2026-12-25"
      },
      {
        "what": "The evidence of the Gap names the lines of the phase's design as they stand now: a dated note added to its §7.9 moved every line below it by 22, so 10 citations moved with them.",
        "when": "2026-12-25"
      },
      {
        "what": "The count of test cases reads 94, 17 more than planned, 59 of them in the component set, and 780 tests in the module: the two cases that came with the last two fixes, one in `SecretTest` and one in `ConfigPropertiesTest`, were not yet counted.",
        "when": "2026-12-25"
      },
      {
        "what": "The configuration is named among the systems, with its own board: it is the first part of the bot runtime to be built, and had no entry in the registry of systems when this board was laid.",
        "when": "2026-12-25"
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
    "69": "../69-storage-keyed-stores/dashboard.html",
    "70": "../70-typed-settings/dashboard.html",
    "71": "../71-storage-subscriptions-and-erasure/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "logging-events": "../../../../dashboards/logging-events/index.html",
      "configuration": "../../../../dashboards/configuration/index.html"
    }
  }
}
);
