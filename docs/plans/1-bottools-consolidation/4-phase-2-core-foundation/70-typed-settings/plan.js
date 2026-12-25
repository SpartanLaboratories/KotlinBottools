/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 70,
  "slug": "70-typed-settings",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings",
  "kind": "issue",
  "title": "Typed settings",
  "issueTitle": "Phase 2 · 7 — Setting<T> and typed access to guild settings",
  "function": "`bottools-core` stores a guild's settings as text and says nothing about their types. A key and the codec that reads its text are held apart, so each caller has to pair them itself, and a default has no place to live. This run adds the `com.spartanlabs.bottools.setting` package. `Setting<T>` holds a setting's key, its codec and an optional default. `read` and `write` on `GuildSettingStore` work in the setting's type, and `readFormatted` and `writeParsed` work in a person's text, for commands that handle any setting. The store itself stays text in and text out, so a new setting needs no migration. The command model (#5) and the bot runtime (#7) build on it. Unit 7 of #4, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-24T16:27:52Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-70-typed-settings",
  "baseline": {
    "ref": "main",
    "sha": "8224a777693f7773dc284231bf987d31f00798c0",
    "date": "2026-12-24"
  },
  "asBuilt": {
    "sha": "29de98e2d7ac7ab9bfe9e753ead0417dcbd087ef",
    "merge": "29de98e2d7ac7ab9bfe9e753ead0417dcbd087ef",
    "pr": 92,
    "date": "2026-12-25",
    "at": "2026-12-25T06:48:34Z",
    "footprint": {
      "computed": {
        "base": "8224a77",
        "merge": "29de98e",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 62,
        "add": 31382,
        "del": 5025,
        "byKind": {
          "code": {
            "files": 3,
            "add": 296,
            "del": 8
          },
          "tests": {
            "files": 10,
            "add": 1008,
            "del": 0
          },
          "dump": {
            "files": 1,
            "add": 17,
            "del": 0
          },
          "documents": {
            "files": 12,
            "add": 1667,
            "del": 2
          },
          "boards": {
            "files": 36,
            "add": 28394,
            "del": 5015
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 45,
          "add": 30048,
          "del": 5015,
          "kinds": {
            "documents": 1654,
            "boards": 33409
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 24,
              "add": 24645,
              "del": 4785,
              "kinds": {
                "documents": 1654,
                "boards": 27776
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 21,
                  "add": 23859,
                  "del": 4618,
                  "kinds": {
                    "documents": 1654,
                    "boards": 26823
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 18,
                      "add": 23351,
                      "del": 4574,
                      "kinds": {
                        "documents": 1654,
                        "boards": 26271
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
              "add": 5403,
              "del": 230,
              "kinds": {
                "boards": 5633
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/settings/",
                  "files": 4,
                  "add": 4903,
                  "del": 0,
                  "kinds": {
                    "boards": 4903
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/text-codecs/",
                  "files": 4,
                  "add": 98,
                  "del": 46,
                  "kinds": {
                    "boards": 144
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/storage/",
                  "files": 4,
                  "add": 76,
                  "del": 44,
                  "kinds": {
                    "boards": 120
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/ids-and-names/",
                  "files": 2,
                  "add": 32,
                  "del": 12,
                  "kinds": {
                    "boards": 44
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/logging-events/",
                  "files": 2,
                  "add": 6,
                  "del": 6,
                  "kinds": {
                    "boards": 12
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 14,
          "add": 1321,
          "del": 8,
          "kinds": {
            "code": 304,
            "tests": 1008,
            "dump": 17
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 13,
              "add": 1304,
              "del": 8,
              "kinds": {
                "code": 304,
                "tests": 1008
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 10,
                  "add": 1008,
                  "del": 0,
                  "kinds": {
                    "tests": 1008
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 10,
                      "add": 1008,
                      "del": 0,
                      "kinds": {
                        "tests": 1008
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 3,
                  "add": 296,
                  "del": 8,
                  "kinds": {
                    "code": 304
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 3,
                      "add": 296,
                      "del": 8,
                      "kinds": {
                        "code": 304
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
              "add": 17,
              "del": 0,
              "kinds": {
                "dump": 17
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/dashboard.html",
          "add": 8336,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/index.html",
          "add": 3638,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/plan.js",
          "add": 2665,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/plan.json",
          "add": 2662,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/dashboard.html",
          "add": 1652,
          "del": 565,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/plan.js",
          "add": 1611,
          "del": 541,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/plan.json",
          "add": 1611,
          "del": 541,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 1080,
          "del": 991,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 1040,
          "del": 968,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 1040,
          "del": 968,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/plan.md",
          "add": 1186,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/content.json",
          "add": 1175,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 272,
          "del": 63,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 257,
          "del": 52,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 257,
          "del": 52,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
          "add": 284,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
          "add": 250,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/consequences.md",
          "add": 230,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 196,
          "del": 30,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 144,
          "del": 61,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/final-implementation.md",
          "add": 187,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/SettingAccess.kt",
          "add": 168,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "settings"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 156,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 156,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 115,
          "del": 35,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/Setting.kt",
          "add": 114,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "settings"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
          "add": 110,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt",
          "add": 103,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
          "add": 81,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/workspace.dsl",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/index.html",
          "add": 49,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/setting/SettingGatingTest.kt",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/index.html",
          "add": 38,
          "del": 22,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/content.json",
          "add": 35,
          "del": 10,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/WatchingSettingStore.kt",
          "add": 44,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/CancelledCaller.kt",
          "add": 35,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/content.json",
          "add": 23,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 15,
          "del": 14,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/LoosePercentCodec.kt",
          "add": 26,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt",
          "add": 14,
          "del": 8,
          "bin": false,
          "kind": "code",
          "system": "storage"
        },
        {
          "path": "docs/dashboards/ids-and-names/content.json",
          "add": 16,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/ids-and-names/index.html",
          "add": 16,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/api/bottools-core.api",
          "add": 17,
          "del": 0,
          "bin": false,
          "kind": "dump",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/consequences.md",
          "add": 17,
          "del": 0,
          "bin": false,
          "kind": "documents",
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
          "path": "docs/dashboards/storage/state.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/storage/workspace.dsl",
          "add": 8,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/state.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 8,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/workspace.dsl",
          "add": 7,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 12,
        "add": 62,
        "del": 14
      }
    }
  },
  "systems": [
    {
      "slug": "settings",
      "name": "Settings",
      "slot": 11,
      "top": "Settings",
      "status": "built",
      "board": "docs/dashboards/settings/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-25T06:54:23Z",
    "updated": "2026-12-25T06:54:23Z",
    "detail": "Landed in PR #92.",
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
        "name": "The setting",
        "state": "done",
        "rows": [
          "setting-type",
          "setting-default",
          "settings-tests",
          "abi-dump-and-version"
        ],
        "brief": "A setting names its key, its codec and an optional default, and refuses a default it could not read back",
        "kind": "work",
        "steps": [
          {
            "id": "class",
            "name": "Setting and its check of a typed value",
            "state": "done",
            "finished": "2026-12-25T02:14:10Z"
          },
          {
            "id": "tests",
            "name": "the codec that breaks its contract and SettingTest",
            "state": "done",
            "finished": "2026-12-25T02:14:20Z"
          }
        ],
        "started": "2026-12-25T02:13:30Z",
        "finished": "2026-12-25T02:14:50Z",
        "report": "Setting names its key, its codec and an optional default, and refuses a default that its codec cannot hold or could not read back. The public API dump grew by 10 lines, to 624, as planned, and the module's check passes."
      },
      {
        "id": "s2",
        "name": "Values in the setting's type",
        "state": "done",
        "rows": [
          "typed-access",
          "settings-tests",
          "abi-dump-and-version"
        ],
        "brief": "A guild's setting is read and written as a value of its own type",
        "kind": "work",
        "steps": [
          {
            "id": "access",
            "name": "read and write",
            "state": "done",
            "finished": "2026-12-25T02:15:10Z"
          },
          {
            "id": "tests",
            "name": "the watching store and SettingAccessTest",
            "state": "done",
            "finished": "2026-12-25T02:16:08Z"
          }
        ],
        "started": "2026-12-25T02:14:50Z",
        "finished": "2026-12-25T02:16:22Z",
        "report": "read and write take and give a guild's setting in the setting's own type: an unset setting reads as its default or as a miss, a stored text that does not decode is Corrupt, and a value the codec could not read back reaches no store. The public API dump is 629 lines, as planned, and the module's check passes."
      },
      {
        "id": "s3",
        "name": "A person's text",
        "state": "done",
        "rows": [
          "person-text-access",
          "settings-tests",
          "abi-dump-and-version"
        ],
        "brief": "A guild's setting is shown as text and changed by what a person typed",
        "kind": "work",
        "steps": [
          {
            "id": "rule",
            "name": "StoredText.isStorable and its tables",
            "state": "done",
            "finished": "2026-12-25T02:16:45Z"
          },
          {
            "id": "access",
            "name": "readFormatted and writeParsed",
            "state": "done",
            "finished": "2026-12-25T02:17:07Z"
          },
          {
            "id": "tests",
            "name": "SettingTextAccessTest",
            "state": "done",
            "finished": "2026-12-25T02:17:54Z"
          }
        ],
        "started": "2026-12-25T02:16:22Z",
        "finished": "2026-12-25T02:18:14Z",
        "report": "readFormatted shows a guild's setting as text, its default when it is unset, and writeParsed stores what a person typed and answers with its shown form. Typed text that does not parse, or that no store takes, is a failure and reaches no store. The public API dump is 631 lines, as planned, and the module's check passes."
      },
      {
        "id": "s4",
        "name": "Smoke, exact texts and privacy",
        "state": "done",
        "rows": [
          "setting-type",
          "setting-default",
          "typed-access",
          "person-text-access",
          "settings-tests"
        ],
        "brief": "The typed settings pass a smoke run, their messages are fixed and none holds a value",
        "kind": "work",
        "steps": [
          {
            "id": "smoke",
            "name": "the gating class",
            "state": "done",
            "finished": "2026-12-25T02:18:31Z"
          },
          {
            "id": "texts",
            "name": "the deterministic class",
            "state": "done",
            "finished": "2026-12-25T02:18:49Z"
          },
          {
            "id": "privacy",
            "name": "the nonfunctional class",
            "state": "done",
            "finished": "2026-12-25T02:19:08Z"
          }
        ],
        "started": "2026-12-25T02:18:14Z",
        "finished": "2026-12-25T02:19:19Z",
        "report": "A smoke case reads, writes, shows and changes one setting; the exact text of every message is fixed; and no failure, refusal or printed setting holds a stored, a typed or a default value. The module's check passes."
      },
      {
        "id": "s5",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "The repository's documents describe the typed settings",
        "kind": "work",
        "steps": [
          {
            "id": "documents",
            "name": "README.md",
            "state": "done",
            "finished": "2026-12-25T02:19:38Z"
          }
        ],
        "started": "2026-12-25T02:19:19Z",
        "finished": "2026-12-25T02:19:38Z",
        "report": "README.md, CHANGELOG.md and the module table of CONTRIBUTING.md describe the typed settings."
      },
      {
        "id": "s6",
        "name": "Proof",
        "state": "done",
        "rows": [
          "settings-tests",
          "abi-dump-and-version"
        ],
        "brief": "The module and the API reference pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "core",
            "name": "check bottools-core",
            "state": "done",
            "finished": "2026-12-25T02:20:05Z"
          },
          {
            "id": "sets",
            "name": "run each set's task",
            "state": "done",
            "finished": "2026-12-25T02:20:24Z"
          },
          {
            "id": "reference",
            "name": "check the umbrella's jars and the aggregated reference",
            "state": "done",
            "finished": "2026-12-25T02:20:47Z"
          }
        ],
        "started": "2026-12-25T02:19:38Z",
        "finished": "2026-12-25T02:20:58Z",
        "report": "The module's check passes with 682 tests in 94 classes, the numbers the plan expects: gating 53, component 503, deterministic 88, integration 15, nonfunctional 23. The gating, component, deterministic and nonfunctional sets also pass when run on their own, with each new class in its own set. The umbrella's sources and documentation jars and the aggregated API reference are checked and hold the change. One deviation: the new README sentences are wrapped as the paragraph around them is.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-25T06:54:23Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-24T16:27:52Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-24T16:27:52Z",
          "ended": "2026-12-24T16:45:30Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-24T16:27:52Z"
          },
          "detail": "Sized; the interview starts."
        }
      ],
      "plan": [
        {
          "since": "2026-12-24T16:45:30Z",
          "ended": "2026-12-24T16:51:53Z",
          "endedBy": "run-restarted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-24T16:51:53Z"
          },
          "detail": "The design of typed settings still fits the code as built, and what a typed write checks, what a corrupt value reports and what text no store takes gives back are settled.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-24T16:45:30Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-24T16:45:30Z",
                "finished": "2026-12-24T16:51:53Z",
                "report": "The design of typed settings still fits the code as built, and what a typed write checks, what a corrupt value reports and what text no store takes gives back are settled."
              },
              {
                "id": "write",
                "state": "current",
                "started": "2026-12-24T16:51:53Z"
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
          "outage": "the desktop app restarted and the run's process stopped while the plan was being written"
        },
        {
          "since": "2026-12-25T01:36:30Z",
          "ended": "2026-12-25T02:07:24Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-25T02:04:28Z"
          },
          "detail": "The change publishes nothing and moves no existing caller, and its known gaps, open assumptions and follow-ups are recorded, each follow-up with its owner.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-24T16:45:30Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-24T16:45:30Z",
                "finished": "2026-12-24T16:51:53Z",
                "report": "The design of typed settings still fits the code as built, and what a typed write checks, what a corrupt value reports and what text no store takes gives back are settled."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-24T16:51:53Z",
                "finished": "2026-12-25T01:51:11Z",
                "report": "The plan is drafted: a new setting package with Setting<T> and four functions on the settings store, 49 new test cases in six new classes and one landed one, and the texts of the documents, in six stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-25T01:51:11Z",
                "finished": "2026-12-25T01:59:06Z",
                "report": "The plan holds against the code and the phase design after seven small corrections, and a trial build of the planned code passes with its tests, 682 in 94 classes, and the API reference.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-25T01:59:06Z",
                "finished": "2026-12-25T02:04:28Z",
                "report": "The change publishes nothing and moves no existing caller, and its known gaps, open assumptions and follow-ups are recorded, each follow-up with its owner."
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-25T02:04:28Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Should every typed write be checked by decoding the encoded value again, whichever codec it uses, and should the phase design's section 7.5 take the dated note drafted in section 6.5 of the plan?",
              "options": [
                "Check every codec and add the note",
                "Check only codecs the library does not supply",
                "Make no check"
              ],
              "answer": null,
              "asked": "2026-12-25T02:07:24Z",
              "answered": "2026-12-25T02:09:04Z"
            }
          ]
        },
        {
          "since": "2026-12-25T02:09:04Z",
          "ended": "2026-12-25T02:11:37Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T02:09:04Z"
          },
          "detail": "Every codec is checked on a typed write, and the phase design takes the dated note.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-24T16:45:30Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-24T16:45:30Z",
                "finished": "2026-12-24T16:51:53Z",
                "report": "The design of typed settings still fits the code as built, and what a typed write checks, what a corrupt value reports and what text no store takes gives back are settled."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-24T16:51:53Z",
                "finished": "2026-12-25T01:51:11Z",
                "report": "The plan is drafted: a new setting package with Setting<T> and four functions on the settings store, 49 new test cases in six new classes and one landed one, and the texts of the documents, in six stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-25T01:51:11Z",
                "finished": "2026-12-25T01:59:06Z",
                "report": "The plan holds against the code and the phase design after seven small corrections, and a trial build of the planned code passes with its tests, 682 in 94 classes, and the API reference.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-25T01:59:06Z",
                "finished": "2026-12-25T02:04:28Z",
                "report": "The change publishes nothing and moves no existing caller, and its known gaps, open assumptions and follow-ups are recorded, each follow-up with its owner."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-25T02:04:28Z",
                "finished": "2026-12-25T02:11:37Z",
                "report": "The plan is accepted: one setting class and four operations on the settings store, with every typed write checked by decoding it again."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-25T02:11:37Z",
          "ended": "2026-12-25T02:13:30Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-25T02:11:37Z"
          },
          "detail": "The plan is accepted: one setting class and four operations on the settings store, with every typed write checked by decoding it again.",
          "branch": "feat/issue-70-typed-settings"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-25T02:13:30Z",
          "ended": "2026-12-25T02:21:17Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T02:20:58Z",
            "note": "s6 reported done; Quality Review next"
          },
          "detail": "The module's check passes with 682 tests in 94 classes, the numbers the plan expects: gating 53, component 503, deterministic 88, integration 15, nonfunctional 23. The gating, component, deterministic and nonfunctional sets also pass when run on their own, with each new class in its own set. The umbrella's sources and documentation jars and the aggregated API reference are checked and hold the change. One deviation: the new README sentences are wrapped as the paragraph around them is.",
          "stages": [
            {
              "id": "s1",
              "name": "The setting",
              "state": "done",
              "rows": [
                "setting-type",
                "setting-default",
                "settings-tests",
                "abi-dump-and-version"
              ],
              "brief": "A setting names its key, its codec and an optional default, and refuses a default it could not read back",
              "kind": "work",
              "steps": [
                {
                  "id": "class",
                  "name": "Setting and its check of a typed value",
                  "state": "done",
                  "finished": "2026-12-25T02:14:10Z"
                },
                {
                  "id": "tests",
                  "name": "the codec that breaks its contract and SettingTest",
                  "state": "done",
                  "finished": "2026-12-25T02:14:20Z"
                }
              ],
              "started": "2026-12-25T02:13:30Z",
              "finished": "2026-12-25T02:14:50Z",
              "report": "Setting names its key, its codec and an optional default, and refuses a default that its codec cannot hold or could not read back. The public API dump grew by 10 lines, to 624, as planned, and the module's check passes."
            },
            {
              "id": "s2",
              "name": "Values in the setting's type",
              "state": "done",
              "rows": [
                "typed-access",
                "settings-tests",
                "abi-dump-and-version"
              ],
              "brief": "A guild's setting is read and written as a value of its own type",
              "kind": "work",
              "steps": [
                {
                  "id": "access",
                  "name": "read and write",
                  "state": "done",
                  "finished": "2026-12-25T02:15:10Z"
                },
                {
                  "id": "tests",
                  "name": "the watching store and SettingAccessTest",
                  "state": "done",
                  "finished": "2026-12-25T02:16:08Z"
                }
              ],
              "started": "2026-12-25T02:14:50Z",
              "finished": "2026-12-25T02:16:22Z",
              "report": "read and write take and give a guild's setting in the setting's own type: an unset setting reads as its default or as a miss, a stored text that does not decode is Corrupt, and a value the codec could not read back reaches no store. The public API dump is 629 lines, as planned, and the module's check passes."
            },
            {
              "id": "s3",
              "name": "A person's text",
              "state": "done",
              "rows": [
                "person-text-access",
                "settings-tests",
                "abi-dump-and-version"
              ],
              "brief": "A guild's setting is shown as text and changed by what a person typed",
              "kind": "work",
              "steps": [
                {
                  "id": "rule",
                  "name": "StoredText.isStorable and its tables",
                  "state": "done",
                  "finished": "2026-12-25T02:16:45Z"
                },
                {
                  "id": "access",
                  "name": "readFormatted and writeParsed",
                  "state": "done",
                  "finished": "2026-12-25T02:17:07Z"
                },
                {
                  "id": "tests",
                  "name": "SettingTextAccessTest",
                  "state": "done",
                  "finished": "2026-12-25T02:17:54Z"
                }
              ],
              "started": "2026-12-25T02:16:22Z",
              "finished": "2026-12-25T02:18:14Z",
              "report": "readFormatted shows a guild's setting as text, its default when it is unset, and writeParsed stores what a person typed and answers with its shown form. Typed text that does not parse, or that no store takes, is a failure and reaches no store. The public API dump is 631 lines, as planned, and the module's check passes."
            },
            {
              "id": "s4",
              "name": "Smoke, exact texts and privacy",
              "state": "done",
              "rows": [
                "setting-type",
                "setting-default",
                "typed-access",
                "person-text-access",
                "settings-tests"
              ],
              "brief": "The typed settings pass a smoke run, their messages are fixed and none holds a value",
              "kind": "work",
              "steps": [
                {
                  "id": "smoke",
                  "name": "the gating class",
                  "state": "done",
                  "finished": "2026-12-25T02:18:31Z"
                },
                {
                  "id": "texts",
                  "name": "the deterministic class",
                  "state": "done",
                  "finished": "2026-12-25T02:18:49Z"
                },
                {
                  "id": "privacy",
                  "name": "the nonfunctional class",
                  "state": "done",
                  "finished": "2026-12-25T02:19:08Z"
                }
              ],
              "started": "2026-12-25T02:18:14Z",
              "finished": "2026-12-25T02:19:19Z",
              "report": "A smoke case reads, writes, shows and changes one setting; the exact text of every message is fixed; and no failure, refusal or printed setting holds a stored, a typed or a default value. The module's check passes."
            },
            {
              "id": "s5",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "The repository's documents describe the typed settings",
              "kind": "work",
              "steps": [
                {
                  "id": "documents",
                  "name": "README.md",
                  "state": "done",
                  "finished": "2026-12-25T02:19:38Z"
                }
              ],
              "started": "2026-12-25T02:19:19Z",
              "finished": "2026-12-25T02:19:38Z",
              "report": "README.md, CHANGELOG.md and the module table of CONTRIBUTING.md describe the typed settings."
            },
            {
              "id": "s6",
              "name": "Proof",
              "state": "done",
              "rows": [
                "settings-tests",
                "abi-dump-and-version"
              ],
              "brief": "The module and the API reference pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core",
                  "state": "done",
                  "finished": "2026-12-25T02:20:05Z"
                },
                {
                  "id": "sets",
                  "name": "run each set's task",
                  "state": "done",
                  "finished": "2026-12-25T02:20:24Z"
                },
                {
                  "id": "reference",
                  "name": "check the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-25T02:20:47Z"
                }
              ],
              "started": "2026-12-25T02:19:38Z",
              "finished": "2026-12-25T02:20:58Z",
              "report": "The module's check passes with 682 tests in 94 classes, the numbers the plan expects: gating 53, component 503, deterministic 88, integration 15, nonfunctional 23. The gating, component, deterministic and nonfunctional sets also pass when run on their own, with each new class in its own set. The umbrella's sources and documentation jars and the aggregated API reference are checked and hold the change. One deviation: the new README sentences are wrapped as the paragraph around them is.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-25T02:21:17Z",
          "ended": "2026-12-25T02:26:22Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T02:21:17Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T02:26:22Z",
              "findings": {},
              "severity": {
                "minor": 2,
                "other": 1
              },
              "route": "remediation",
              "note": "The code has no finding. All 722 tests of the three modules this review ran passed, and none was skipped. Asked for: three gaps in the tests closed. They are the refusals given to a caller that is already cancelled, the refusals in the gating set, and the message of a refused write. The findings touch the tests against `InMemoryStorage`."
            }
          ]
        },
        {
          "since": "2026-12-25T02:28:45Z",
          "ended": "2026-12-25T02:33:09Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T02:28:45Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-25",
              "at": "2026-12-25T02:33:09Z",
              "findings": {},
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
          "since": "2026-12-25T02:26:22Z",
          "ended": "2026-12-25T02:28:45Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T02:28:38Z",
            "note": "fixes"
          },
          "detail": "All three test fixes are in, each new case seen to fail with its behaviour broken; 686 tests of bottools-core pass.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-25T02:26:30Z",
                "finished": "2026-12-25T02:28:38Z",
                "report": "All three test fixes are in, each new case seen to fail with its behaviour broken; 686 tests of bottools-core pass."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-25T02:28:38Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T02:26:22Z",
              "findings": {},
              "severity": {
                "minor": 2,
                "other": 1
              },
              "route": "remediation",
              "note": "The code has no finding. All 722 tests of the three modules this review ran passed, and none was skipped. Asked for: three gaps in the tests closed. They are the refusals given to a caller that is already cancelled, the refusals in the gating set, and the message of a refused write. The findings touch the tests against `InMemoryStorage`."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-25T02:33:09Z",
          "ended": "2026-12-25T03:30:16Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-25T03:27:58Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Review the inline documentation",
                "state": "done",
                "started": "2026-12-25T02:33:20Z",
                "finished": "2026-12-25T02:42:59Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile the documentation",
                "state": "done",
                "started": "2026-12-25T02:42:59Z",
                "finished": "2026-12-25T02:55:22Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-25T02:55:22Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan",
                "state": "done",
                "started": "2026-12-25T02:55:22Z",
                "finished": "2026-12-25T03:10:13Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-25T03:10:13Z",
                "finished": "2026-12-25T03:10:39Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-25T03:11:27Z",
                "finished": "2026-12-25T03:19:48Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-25T03:19:48Z",
                "finished": "2026-12-25T03:27:58Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-25T03:30:16Z",
          "ended": "2026-12-25T03:31:27Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-25T03:30:16Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-25T03:31:27Z",
          "ended": "2026-12-25T06:54:23Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-25T06:49:43Z"
          },
          "detail": "Landed in PR #92."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T02:26:22Z",
        "findings": {},
        "severity": {
          "minor": 2,
          "other": 1
        },
        "route": "remediation",
        "note": "The code has no finding. All 722 tests of the three modules this review ran passed, and none was skipped. Asked for: three gaps in the tests closed. They are the refusals given to a caller that is already cancelled, the refusals in the gating set, and the message of a refused write. The findings touch the tests against `InMemoryStorage`."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-25",
        "at": "2026-12-25T02:33:09Z",
        "findings": {},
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
    "outages": [
      {
        "step": "plan",
        "since": "2026-12-24T16:51:53Z",
        "ended": "2026-12-25T01:36:30Z",
        "reason": "the desktop app restarted and the run's process stopped while the plan was being written"
      }
    ],
    "asked": [
      {
        "step": "plan",
        "text": "Should every typed write be checked by decoding the encoded value again, whichever codec it uses, and should the phase design's section 7.5 take the dated note drafted in section 6.5 of the plan?",
        "options": [
          "Check every codec and add the note",
          "Check only codecs the library does not supply",
          "Make no check"
        ],
        "answer": null,
        "asked": "2026-12-25T02:07:24Z",
        "answered": "2026-12-25T02:09:04Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-25T02:07:24Z",
        "ended": "2026-12-25T02:09:04Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Review the inline documentation",
          "state": "done",
          "started": "2026-12-25T02:33:20Z",
          "finished": "2026-12-25T02:42:59Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile the documentation",
          "state": "done",
          "started": "2026-12-25T02:42:59Z",
          "finished": "2026-12-25T02:55:22Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-25T02:55:22Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan",
          "state": "done",
          "started": "2026-12-25T02:55:22Z",
          "finished": "2026-12-25T03:10:13Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-25T03:10:13Z",
          "finished": "2026-12-25T03:10:39Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-25T03:11:27Z",
          "finished": "2026-12-25T03:19:48Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-25T03:19:48Z",
          "finished": "2026-12-25T03:27:58Z"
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
      "note": "written on this board at sized from #4's research summary (settings, codecs and one parsing vocabulary), its findings on settings and names and architecture §2.1, with this unit's row in §13.1, and from the code at the baseline, which holds the codecs of #67 and the stores of #69 and #71"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.5, with §7.4's note on what a supplied codec refuses, its non-goals (§4) and alternatives (§12), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "six stages, from the setting itself to a last one that proves the module and the API reference, with the consequences; the plan adds the options it weighed on the check of a typed write, the default, typed text that no store takes and the tests, and the phase design carries a dated note on the points this unit settles"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-25",
      "ref": "PR #92",
      "note": "merged as 29de98e"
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
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The design of typed settings still fits the code as built, and what a typed write checks, what a corrupt value reports and what text no store takes gives back are settled."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: a new setting package with Setting<T> and four functions on the settings store, 49 new test cases in six new classes and one landed one, and the texts of the documents, in six stages."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds against the code and the phase design after seven small corrections, and a trial build of the planned code passes with its tests, 682 in 94 classes, and the API reference."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The change publishes nothing and moves no existing caller, and its known gaps, open assumptions and follow-ups are recorded, each follow-up with its owner."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (a decision on how a typed write is checked, with a dated note on the phase design)"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Resumed at the plan"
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
      "label": "Branch `feat/issue-70-typed-settings` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s1 done; s2 current: Values in the setting's type"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s2 done; s3 current: A person's text"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s3 done; s4 current: Smoke, exact texts and privacy"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s4 done; s5 current: Documents"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "s5 done; s6 current: Proof"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: changes requested, 3 findings (2 minor, 1 other)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction: fixes"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Implementation done (6 stages)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Review the inline documentation current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile the documentation current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile the plan current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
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
      "label": "Landed in PR #92, merge 29de98e",
      "ref": "PR #92"
    }
  ],
  "rows": [
    {
      "id": "setting-type",
      "group": "Code",
      "name": "`Setting<T>`, the typed key",
      "system": "settings",
      "where": "`bottools-core`: `com.spartanlabs.bottools.setting`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing ties a setting's key to the codec that reads its text. A `SettingKey` is a bare name and a `TextCodec` knows no key, so every caller pairs the two by hand, and two callers can read one key with two codecs.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/SettingKey.kt:29` — the key is a value class over text, with no type of the value it names",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodec.kt:49` — a codec turns text into a value and holds no key",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6` — the earlier command holds every property as a `String?`"
        ],
        "source": "../architecture.md §7.5",
        "link": "../architecture.md#75-settings"
      },
      "options": [
        {
          "id": "one-final-class",
          "name": "One final class holding a `SettingKey` and a `TextCodec<T>`, equal only to itself",
          "verdict": "accepted",
          "why": "The key, its type and its text form are declared once. The runtime's registry, not equality, rejects a key declared twice.",
          "source": "../architecture.md §7.5",
          "link": "../architecture.md#75-settings"
        },
        {
          "id": "equality-on-key",
          "name": "Equality of `Setting` on its key",
          "verdict": "declined",
          "why": "It hides two codecs stored under one key.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "setting-as-getter",
          "name": "A setting written as a property with a getter, as a `SettingKey` constant is",
          "verdict": "declined",
          "why": "Each read of a getter would make another setting, unequal to the last, and check the default again. A setting is a `val` with an initializer.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-settingt"
        },
        {
          "id": "validation-hook",
          "name": "A validation hook on the setting",
          "verdict": "declined",
          "why": "A value's rule lives in its codec. A setting with a rule of its own has a `TextCodec` of its own.",
          "source": "plan.md §4",
          "link": "plan.md#no-validation-hook"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`Setting<T>` is one final class that holds a setting's key, the codec of its value and an optional default.",
            "ref": "plan.md#52-settingt",
            "excerpt": {
              "ref": "plan.md#52-settingt",
              "heading": "5.2 `Setting<T>`",
              "paragraph": "A setting is one final class with a `key`, a `codec` and an optional default.",
              "hash": "0502af885d57"
            }
          },
          {
            "text": "A setting is equal only to itself, so two settings of one key and one codec are not equal.",
            "ref": "plan.md#52-settingt",
            "excerpt": {
              "ref": "plan.md#52-settingt",
              "heading": "5.2 `Setting<T>`",
              "paragraph": "A setting is one final class with a `key`, a `codec` and an optional default.",
              "hash": "0502af885d57"
            }
          }
        ],
        "defense": "A setting is declared once, in the module that owns it, and holds everything a reader needs to turn the stored text into a value. Equality on the key would hide two codecs stored under one key, so a setting equals itself alone. Settings are extended by writing a `TextCodec`, so the class stays final.",
        "steps": [
          {
            "id": "s1.class",
            "what": "Add `Setting<T>` with its public `key` and `codec`, equality by identity, and a `toString` that prints the key and leaves the default out.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/Setting.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-settingkt"
          },
          {
            "id": "s1.tests",
            "what": "Test that a setting gives back its key and codec, and that two settings of one key and codec are not equal.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s4.texts",
            "what": "Pin how a setting prints.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#83-deterministic-set"
          }
        ],
        "tests": [
          "component — `SettingTest` (new, 8 cases, shared with the default): the key, the codec and equality",
          "deterministic — `SettingTextsDeterministicTest` (new): a setting prints its key and nothing else"
        ],
        "risks": [
          "Two settings declared under one key are not noticed until the bot runtime's registry (#7) rejects the second",
          "A setting written as a property with a getter is another setting at each read; only the KDoc warns of it",
          "The names of the package and the class are fixed for good with the first release"
        ],
        "source": "plan.md §5.1, §5.2, §6.1, §8.2",
        "link": "plan.md#52-settingt"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`Setting<T>` was built as one final class with a public `key` and `codec` and an optional default. It prints as its key alone, and a test pins that text.",
            "state": "as-planned"
          },
          {
            "text": "Equality was left as identity: a test makes two settings of one key and one codec, and they are not equal.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/Setting.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt"
        ]
      }
    },
    {
      "id": "setting-default",
      "group": "Code",
      "name": "The default of a setting",
      "system": "settings",
      "where": "`bottools-core`: `com.spartanlabs.bottools.setting`",
      "gap": {
        "kind": "missing",
        "summary": "A setting's default has no place to live. The store answers `NotFound` for a setting that was never set, so each caller has to supply its own fallback, and two callers of one setting can disagree. Some settings, such as a default role, have no default at all.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSettingStore.kt:47` — a setting with no value is `NotFound`",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:24` — the earlier command shows an unset property as an empty text",
          "`../research/settings-and-names.md:116` — a default given at each read lets two call sites disagree"
        ],
        "source": "../research/settings-and-names.md F3",
        "link": "../research/settings-and-names.md#f3-defaults-one-type-optional-default"
      },
      "options": [
        {
          "id": "optional-default",
          "name": "An optional default held by the setting, read through `hasDefault` and `defaultValue(): Result<T>`",
          "verdict": "accepted",
          "why": "The default is declared once, beside the key, and a setting without one says so through a `Result`, never a `T?`.",
          "source": "../architecture.md §7.5",
          "link": "../architecture.md#75-settings"
        },
        {
          "id": "two-setting-types",
          "name": "Two setting types, one of which always yields a value",
          "verdict": "declined",
          "why": "The admin plugin and `property<T>` handle every `Setting<*>` through one type. A read can still fail in the store, so the second type would save only the `NotFound` case.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "default-at-the-read",
          "name": "A default given at the read",
          "verdict": "declined",
          "why": "It scatters the default over the call sites and hides it from the admin plugin, which has to show it.",
          "source": "../research/settings-and-names.md F3",
          "link": "../research/settings-and-names.md#f3-defaults-one-type-optional-default"
        },
        {
          "id": "nullable-default",
          "name": "A `null` that stands for no default",
          "verdict": "declined",
          "why": "Two public constructors and no primary one let the constructor say that there is no default.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-settingt"
        },
        {
          "id": "default-per-guild",
          "name": "A default that differs by guild",
          "verdict": "declined",
          "why": "A setting has one default for every guild. A module that needs another declares the setting without one, and applies its own where a read is `NotFound`.",
          "source": "plan.md §4",
          "link": "plan.md#no-default-that-differs-by-guild"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A setting is made with a default or without one, by a constructor for each case.",
            "ref": "plan.md#52-settingt",
            "excerpt": {
              "ref": "plan.md#52-settingt",
              "heading": "5.2 `Setting<T>`",
              "paragraph": "A setting is one final class with a `key`, a `codec` and an optional default.",
              "hash": "0502af885d57"
            }
          },
          {
            "text": "The default is read through `hasDefault` and `defaultValue()`, which is `NotFound` for a setting without one.",
            "ref": "plan.md#52-settingt",
            "excerpt": {
              "ref": "plan.md#52-settingt",
              "heading": "5.2 `Setting<T>`",
              "paragraph": "A setting is one final class with a `key`, a `codec` and an optional default.",
              "hash": "0502af885d57"
            }
          },
          {
            "text": "A default that its codec could not read back is refused with an `IllegalArgumentException` when the setting is made.",
            "ref": "plan.md#53-the-check-of-a-typed-value",
            "excerpt": {
              "ref": "plan.md#53-the-check-of-a-typed-value",
              "heading": "5.3 The check of a typed value",
              "paragraph": "`encodeChecked` encodes a value and requires that the codec's own `decode` reads the text back.",
              "hash": "1cfcdb6fac8e"
            }
          }
        ],
        "defense": "The default stands beside the key and the codec, so every reader of the setting falls back to the same value. It is checked when the setting is made, by the same check as a typed write, so a default that could not be read back shows at once and not at some later read.",
        "steps": [
          {
            "id": "s1.class",
            "what": "Add the two constructors, `hasDefault` and `defaultValue()`, and check a default through `encodeChecked`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/Setting.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#61-settingkt"
          },
          {
            "id": "s1.tests",
            "what": "Test a setting with and without a default, every supplied codec's values as defaults, and the defaults that are refused.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/LoosePercentCodec.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s4.privacy",
            "what": "Show that neither a refused default nor a printed setting holds the default's value.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#85-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `SettingTest` (new): the default's instance, `false`, zero and an empty list as defaults, and the refusals",
          "nonfunctional — `SettingPrivacyNonFunctionalTest` (new): a refused default is not in its refusal, and a setting prints none of its default"
        ],
        "risks": [
          "A refused default throws where the setting is made, so the first use of anything in that file or object fails",
          "A mutable default is shared by every read: a change to it changes what later reads give, and it is not checked again"
        ],
        "source": "plan.md §5.2, §5.3, §6.1, §8.2",
        "link": "plan.md#52-settingt"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Two constructors were built, one without a default and one with it.",
            "state": "as-planned"
          },
          {
            "text": "`hasDefault` and `defaultValue()` were built. A setting with a default gives the same instance at each call, `false`, zero and an empty list included, and one without gives `NotFound` of the guild settings.",
            "state": "as-planned"
          },
          {
            "text": "The constructor was made to check a default by the same rule as a typed write, and it throws `IllegalArgumentException`. Tests show that neither the refusal nor a printed setting holds the default.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/Setting.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/LoosePercentCodec.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt"
        ]
      }
    },
    {
      "id": "typed-access",
      "group": "Code",
      "name": "`read` and `write` in the setting's type",
      "system": "settings",
      "where": "`bottools-core`: `com.spartanlabs.bottools.setting`",
      "gap": {
        "kind": "missing",
        "summary": "`GuildSettingStore` takes and returns text only. A caller that wants a value decodes it, applies the default and decides what a text that does not decode means, each time.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSettingStore.kt:49` — `read` returns the stored text",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/GuildSettingStore.kt:60` — `set` takes the text to store",
          "`../research/settings-and-names.md:238` — a silent fall back to the default could turn a disabled feature on again"
        ],
        "source": "../architecture.md §7.5",
        "link": "../architecture.md#75-settings"
      },
      "options": [
        {
          "id": "extensions-on-the-store",
          "name": "Extension functions `read` and `write` on `GuildSettingStore`: the stored value decoded, else the default, else `NotFound`; a stored text that does not decode is `Corrupt`",
          "verdict": "accepted",
          "why": "The store stays text in and text out and never learns a setting's type, and a new setting needs no migration.",
          "source": "../architecture.md §7.5",
          "link": "../architecture.md#75-settings"
        },
        {
          "id": "default-for-undecodable",
          "name": "The default in place of a stored text that does not decode",
          "verdict": "declined",
          "why": "A corrupt value, or one from a newer version, would quietly change what the bot does.",
          "source": "../research/settings-and-names.md §5",
          "link": "../research/settings-and-names.md#5-pitfalls-and-regrets"
        },
        {
          "id": "write-with-no-check",
          "name": "A write with no check of its own",
          "verdict": "declined",
          "why": "A codec that a consumer writes need not refuse a value it cannot hold. Such a value would be stored, and every later read of it could be `Corrupt`.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-check-of-a-typed-value"
        },
        {
          "id": "supplied-codecs-exempt",
          "name": "The check for the codecs the library does not supply alone",
          "verdict": "declined",
          "why": "Each supplied codec would need a mark, and the mark would not hold for a supplied list, which can hold a consumer's element codec.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-check-of-a-typed-value"
        },
        {
          "id": "equal-after-round-trip",
          "name": "A check that the value read back is equal to the one written",
          "verdict": "declined",
          "why": "A value's type may have no useful `equals`, so the check asks only that the text decodes.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-check-of-a-typed-value"
        },
        {
          "id": "typed-clear",
          "name": "A typed `clear`",
          "verdict": "declined",
          "why": "The store's own `clear` with the setting's key unsets a setting. A typed function would add a name and no behaviour.",
          "source": "plan.md §4",
          "link": "plan.md#no-typed-clear"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`read` gives the stored value, else the setting's default, else `NotFound`.",
            "ref": "plan.md#54-reading",
            "excerpt": {
              "ref": "plan.md#54-reading",
              "heading": "5.4 Reading",
              "paragraph": "`read(guild, setting)` makes one read of the port.",
              "hash": "070f8d5aea3d"
            }
          },
          {
            "text": "A stored text that does not decode is `Corrupt`, never the default.",
            "ref": "plan.md#54-reading",
            "excerpt": {
              "ref": "plan.md#54-reading",
              "heading": "5.4 Reading",
              "paragraph": "`read(guild, setting)` makes one read of the port.",
              "hash": "070f8d5aea3d"
            }
          },
          {
            "text": "`write` stores a value only when its codec reads the encoded text back, whichever codec it is.",
            "ref": "plan.md#53-the-check-of-a-typed-value",
            "excerpt": {
              "ref": "plan.md#53-the-check-of-a-typed-value",
              "heading": "5.3 The check of a typed value",
              "paragraph": "`encodeChecked` encodes a value and requires that the codec's own `decode` reads the text back.",
              "hash": "1cfcdb6fac8e"
            }
          }
        ],
        "defense": "The store keeps taking and returning text, and the two functions turn it into the setting's type. A stored text that does not decode is reported, because a default in its place would quietly change what the bot does. One rule for every codec costs one `decode` for each write, and nothing is stored that the codec could not read back.",
        "steps": [
          {
            "id": "s2.access",
            "what": "Add `read`, which decodes, falls back to the default or reports `Corrupt`, and `write`, which checks a value and then makes one `set` of the store.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/SettingAccess.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-settingaccesskt"
          },
          {
            "id": "s2.tests",
            "what": "Test both functions over `InMemoryStorage`, and over a store that notes its calls and can fail each one.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/WatchingSettingStore.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s4.texts",
            "what": "Pin the messages of a refused value, of a stored text that does not decode and of a miss.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#83-deterministic-set"
          }
        ],
        "tests": [
          "component — `SettingAccessTest` (new, 15 cases): written values read back, the default and the miss, `Corrupt`, refused values that reach no store, the store's failures and a cancelled caller",
          "deterministic — `SettingTextsDeterministicTest` (new): the message of each refusal and failure",
          "nonfunctional — `SettingPrivacyNonFunctionalTest` (new): no `Corrupt` read and no refusal holds a value"
        ],
        "risks": [
          "A codec narrowed in a later release makes a stored value `Corrupt` until it is written again or cleared",
          "The check asks only that the text decodes, so a codec that reads back another value passes it",
          "The compiler does not flag an ignored `Result`, so a failed write can pass unnoticed"
        ],
        "source": "plan.md §5.3 to §5.5, §5.7, §6.2, §8.2",
        "link": "plan.md#54-reading"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`read` was built as an extension function on `GuildSettingStore`. It gives the stored value, else the default, which it does not store, else the store's own `NotFound`; any other failure of the store comes back unchanged.",
            "state": "as-planned"
          },
          {
            "text": "A stored text that does not decode was made `Corrupt`, with a default or without one. The failure names the setting's key, has the codec's failure as its cause and holds none of the stored text.",
            "state": "as-planned"
          },
          {
            "text": "`write` was built to encode the value and decode it again before it calls the store, for every codec. A refused value throws `IllegalArgumentException` and reaches no store.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/SettingAccess.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/Setting.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/WatchingSettingStore.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt"
        ]
      }
    },
    {
      "id": "person-text-access",
      "group": "Code",
      "name": "`readFormatted` and `writeParsed` in a person's text",
      "system": "settings",
      "where": "`bottools-core`: `com.spartanlabs.bottools.setting`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing reads or writes a setting of unknown type in the text a person types and sees. The commands that show and change settings handle any setting, so they cannot name its type, and what a person types is not always what is stored.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:27` — the earlier command echoes the raw text and stores it unchecked",
          "`../research/settings-and-names.md:63` — the consumers parse what a person typed and format what a person sees, beside the stored form",
          "`../architecture.md:548` — the administrator's commands and `property<T>(setting)` take a `Setting<*>`"
        ],
        "source": "../research/settings-and-names.md F1",
        "link": "../research/settings-and-names.md#f1-the-two-consumers-need-four-operations-and-two-of-them-are-not-the-stored-form"
      },
      "options": [
        {
          "id": "over-any-setting",
          "name": "`readFormatted` and `writeParsed` on `GuildSettingStore`, each taking a `Setting<*>`",
          "verdict": "accepted",
          "why": "The admin plugin and the command model's `property<T>` share one path to show a setting and one to change it. Typed text that does not parse is a `ValueFormatException`.",
          "source": "../architecture.md §7.5",
          "link": "../architecture.md#75-settings"
        },
        {
          "id": "throw-for-unstorable-text",
          "name": "The store's `IllegalArgumentException` for typed text that no store takes",
          "verdict": "declined",
          "why": "What a person types is data, never a mistake of the caller, so text that cannot be stored is a failure in the `Result`.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-a-persons-text"
        },
        {
          "id": "rule-on-the-typed-text",
          "name": "The rule for a stored text asked of the typed text",
          "verdict": "declined",
          "why": "A codec may drop a character that no store takes while it parses, so the rule is asked of the text that would be stored.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-a-persons-text"
        },
        {
          "id": "format-by-locale",
          "name": "Formatting by locale",
          "verdict": "declined",
          "why": "A `format` that takes a locale is an additive change to `TextCodec`, made by the unit that needs it.",
          "source": "plan.md §4",
          "link": "plan.md#no-formatting-by-locale"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`readFormatted` shows the value of any setting, or its default when it is unset, in the form a person sees.",
            "ref": "plan.md#54-reading",
            "excerpt": {
              "ref": "plan.md#54-reading",
              "heading": "5.4 Reading",
              "paragraph": "`read(guild, setting)` makes one read of the port.",
              "hash": "070f8d5aea3d"
            }
          },
          {
            "text": "`writeParsed` stores what a person typed for any setting.",
            "ref": "plan.md#56-a-persons-text",
            "excerpt": {
              "ref": "plan.md#56-a-persons-text",
              "heading": "5.6 A person's text",
              "paragraph": "`writeParsed(guild, setting: Setting<*>, input)` parses, makes the check, formats, and makes one `set`. On success it returns the shown form of what was stored.",
              "hash": "c69bc0f55bd8"
            }
          },
          {
            "text": "`writeParsed` answers with the shown form of the value it stored.",
            "ref": "plan.md#56-a-persons-text",
            "excerpt": {
              "ref": "plan.md#56-a-persons-text",
              "heading": "5.6 A person's text",
              "paragraph": "`writeParsed(guild, setting: Setting<*>, input)` parses, makes the check, formats, and makes one `set`. On success it returns the shown form of what was stored.",
              "hash": "c69bc0f55bd8"
            }
          },
          {
            "text": "Typed text that does not parse is the codec's own `ValueFormatException`.",
            "ref": "plan.md#56-a-persons-text",
            "excerpt": {
              "ref": "plan.md#56-a-persons-text",
              "heading": "5.6 A person's text",
              "paragraph": "`writeParsed(guild, setting: Setting<*>, input)` parses, makes the check, formats, and makes one `set`. On success it returns the shown form of what was stored.",
              "hash": "c69bc0f55bd8"
            }
          },
          {
            "text": "Typed text whose stored form holds U+0000 or an unpaired surrogate, which no store takes, is a `ValueFormatException` too.",
            "ref": "plan.md#56-a-persons-text",
            "excerpt": {
              "ref": "plan.md#56-a-persons-text",
              "heading": "5.6 A person's text",
              "paragraph": "`writeParsed(guild, setting: Setting<*>, input)` parses, makes the check, formats, and makes one `set`. On success it returns the shown form of what was stored.",
              "hash": "c69bc0f55bd8"
            }
          }
        ],
        "defense": "A command that shows or changes a setting cannot name its type, so both functions take any `Setting<*>` and work in text. What a person types can always be wrong, so it comes back as a failure and never as a throw, as long as the codec keeps its contract. Every call to the codec comes before the store's, so a codec that throws has stored nothing.",
        "steps": [
          {
            "id": "s3.rule",
            "what": "Let the rule for a stored text be asked as a question, through `StoredText.isStorable`, which `requireStorable` then calls.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#63-storedtextkt"
          },
          {
            "id": "s3.access",
            "what": "Add `readFormatted` and `writeParsed`, with the private helpers that name the type a `Setting<*>` leaves open.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/SettingAccess.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-settingaccesskt"
          },
          {
            "id": "s3.tests",
            "what": "Test both functions: typed, stored and shown forms, text that is refused, and settings of different types in one list.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s4.privacy",
            "what": "Show that a failure of typed text holds none of the text.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#85-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `SettingTextAccessTest` (new, 15 cases): the stored and shown forms, refused text that reaches no store, and a codec that breaks its contract",
          "deterministic — `StoredTextDeterministicTest` (one more case): `isStorable` answers `true` for exactly the storable texts",
          "deterministic — `SettingTextsDeterministicTest` (new): the message for typed text that no store takes",
          "nonfunctional — `SettingPrivacyNonFunctionalTest` (new): no failure of typed text holds the text"
        ],
        "risks": [
          "`readFormatted` does not say whether it shows a stored value or the default; the store's own `read` tells",
          "`write` throws for a value whose stored text no store takes, where `writeParsed` returns a failure",
          "A text setting is shown as it is, a mention or `@everyone` included; sending it safely is the command layer's part"
        ],
        "source": "plan.md §5.4, §5.6, §5.7, §6.2, §6.3, §8.2",
        "link": "plan.md#56-a-persons-text"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`readFormatted` was built for a `Setting` of any type. It gives what `read` gives, in the codec's shown form.",
            "state": "as-planned"
          },
          {
            "text": "`writeParsed` was built for a `Setting` of any type, and one test changes settings of three types through one list. Every call to the codec comes before the store's, so a codec that throws has stored nothing.",
            "state": "as-planned"
          },
          {
            "text": "The shown form of the stored value was made the answer: `<@&42>` typed for a role is stored as `42` and answered with `42`.",
            "state": "as-planned"
          },
          {
            "text": "The codec's own failure was passed on unchanged, and the store is not called.",
            "state": "as-planned"
          },
          {
            "text": "The stored form is asked of `StoredText.isStorable`, a new internal function that `requireStorable` now calls too. Text that it refuses was made a `ValueFormatException`, and no failure holds what was typed.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/SettingAccess.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt"
        ]
      }
    },
    {
      "id": "settings-tests",
      "group": "Tests",
      "name": "The tests against `InMemoryStorage`",
      "system": "settings",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "The settings store is tested with text alone. No test covers a value that goes through a codec into the store and back, a default, or a stored text that its codec cannot read.",
        "evidence": [
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt:14` — the in-memory store is held to the text contract",
          "`../architecture.md:1165` — the tests against `InMemoryStorage` are part of this unit"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "tests-on-in-memory-storage",
          "name": "`read`, `write`, `readFormatted` and `writeParsed` tested against `InMemoryStorage`",
          "verdict": "accepted",
          "why": "It is the reference the store's contract is proved against.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "cross-module-test",
          "name": "A third test that calls core from another module",
          "verdict": "declined",
          "why": "The four functions are not `inline`, so they are not of the shape that the compiler defect KT-92303 breaks, and a landed test already runs a function of the same shape across the boundary.",
          "source": "plan.md §4, §5.8",
          "link": "plan.md#no-third-cross-module-test-and-no-tests-in-another-module"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every supplied codec's values are written, read, typed and shown over `InMemoryStorage`.",
            "ref": "plan.md#82-component-set",
            "excerpt": {
              "ref": "plan.md#82-component-set",
              "heading": "8.2 Component set",
              "paragraph": "Three classes in `component/bottools/setting/`, 38 cases.",
              "hash": "e55f1d5796cb"
            }
          },
          {
            "text": "The two stand-ins, a store that notes its calls and a codec that breaks its contract, are written by hand.",
            "ref": "plan.md#81-shared-support",
            "excerpt": {
              "ref": "plan.md#81-shared-support",
              "heading": "8.1 Shared support",
              "paragraph": "`support/bottools/setting/LoosePercentCodec.kt` (s1):",
              "hash": "2ead5f6809c7"
            }
          },
          {
            "text": "The change adds 49 test cases, in the component, deterministic, gating and nonfunctional sets.",
            "ref": "plan.md#8-the-tests",
            "excerpt": {
              "ref": "plan.md#8-the-tests",
              "heading": "8. The tests",
              "paragraph": "Tests are under `com.spartanlabs.testing.<set>.bottools.setting`; one new case joins a class of `bottools.storage`. · Shared support is under `com.spartanlabs.testing.support.bottools.setting`. · JUnit 5 through `kotlin.test`. No test uses MockK; the stores and codecs that a test needs are written by hand. · A case that calls a suspend function has `runTest` as its expression body. · Imports follow the repository's region layout. · The `test` compilation sees the `internal` declarations of the test fixtures (§2.2), so `UNSTORABLE_TEXTS`, `STORABLE_TEXTS`, `assertNotFound` and …",
              "hash": "847d32245c48"
            }
          }
        ],
        "defense": "The supplied codecs' own table of values drives the tests, so a codec added to it later is covered with no new case. `InMemoryStorage` returns `NotFound` alone of the store's failures, so the others come from a store written by hand, which also shows what never reached it.",
        "steps": [
          {
            "id": "s1.tests",
            "what": "Write the codec that accepts what it cannot read back, and `SettingTest`.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/LoosePercentCodec.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-shared-support"
          },
          {
            "id": "s2.tests",
            "what": "Write the store that notes its calls, and `SettingAccessTest`.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/WatchingSettingStore.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-shared-support"
          },
          {
            "id": "s3.tests",
            "what": "Write `SettingTextAccessTest`.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s4.smoke",
            "what": "Add the smoke case: a setting read, written, shown and changed by typed text.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/setting/SettingGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#84-gating-set"
          },
          {
            "id": "s4.texts",
            "what": "Pin the exact texts of the typed settings.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#83-deterministic-set"
          },
          {
            "id": "s4.privacy",
            "what": "Show that no failure, refusal or printed setting holds a value.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#85-nonfunctional-set"
          },
          {
            "id": "s6.sets",
            "what": "Run each set's task, and see that every new class has a result file under its set.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/setting/SettingGatingTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:nonfunctionalTest`",
            "link": "plan.md#87-what-to-run-r-1025"
          }
        ],
        "tests": [
          "gating — `SettingGatingTest` (new, 1 case): the smoke case",
          "component — `SettingTest`, `SettingAccessTest` and `SettingTextAccessTest` (new, 38 cases)",
          "deterministic — `SettingTextsDeterministicTest` (new, 5 cases) and `StoredTextDeterministicTest` (one more case)",
          "nonfunctional — `SettingPrivacyNonFunctionalTest` (new, 4 cases)"
        ],
        "risks": [
          "No test calls the four functions from another module",
          "That a setting is declared once, and that Java cannot call the constructors, is not tested"
        ],
        "source": "plan.md §8",
        "link": "plan.md#8-the-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The table of codec cases was run through `read` and `write`, and through `writeParsed` and `readFormatted`, over `InMemoryStorage`.",
            "state": "as-planned"
          },
          {
            "text": "`WatchingSettingStore`, which notes its calls, and `LoosePercentCodec`, which breaks its contract, were written by hand.",
            "state": "as-planned"
          },
          {
            "text": "53 test cases were added, four more than planned: 40 in the component set, 6 in the deterministic set, 2 in the gating set and 5 in the nonfunctional set. The module's `test` task passed with 686 tests in 94 classes.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The code of the main files, the ABI dump, the changelog and the contributing guide are as the plan states them. The KDoc says more, the tests hold four cases more than plan §8 lists, the README's lines break elsewhere, and the commit has another subject.",
              "hash": "2c3c5a716bd9"
            }
          }
        ],
        "files": [
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/setting/SettingGatingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/LoosePercentCodec.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/WatchingSettingStore.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/setting/CancelledCaller.kt"
        ],
        "changes": [
          {
            "what": "Four test cases and one support file, `CancelledCaller.kt`, were added beyond the plan. `SettingAccessTest` and `SettingTextAccessTest` each show that a cancelled caller is still given a refusal made before the store is called. `SettingGatingTest` has a smoke case of what is refused or reported. `SettingPrivacyNonFunctionalTest` shows that the store's own refusal does not hold the value.",
            "why": "Quality Review 1 found the three gaps in the tests: what the KDoc of `write` and `writeParsed` says of a cancelled caller, the refusals in the gating set, and the message of a refused write.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#8-the-tests"
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "settings",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Neither document names a typed setting. The README's list of what `bottools-core` holds has the codecs and the stores, and the changelog describes a guild's settings as text.",
        "evidence": [
          "`README.md:20` — what `bottools-core` holds today",
          "`CHANGELOG.md:75` — `GuildSettingStore` keeps a guild's settings as text",
          "`../architecture.md:1174` — every unit updates both files for what it adds"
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
            "text": "The README, the changelog and the module table of `CONTRIBUTING.md` name the typed settings in the same change.",
            "ref": "plan.md#64-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#64-readme-changelog-and-contributing",
              "heading": "6.4 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "The README needs this update, because what `bottools-core` holds grows.",
              "hash": "425327bfe695"
            }
          }
        ],
        "defense": "The README and CONTRIBUTING list what `bottools-core` holds, so both gain the typed settings, and the changelog gains one bullet. The phase design carries a dated note on the points this unit settles, which lands with the change.",
        "steps": [
          {
            "id": "s5.documents",
            "what": "Add the typed settings to the README's list, to the changelog's `[Unreleased]` and to the `bottools-core` row of CONTRIBUTING's module table.",
            "files": [
              "README.md",
              "CHANGELOG.md",
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#64-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [
          "How the README and the API reference read is checked by eye, not by a test"
        ],
        "source": "plan.md §6.4, §6.5, §8.7",
        "link": "plan.md#64-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The README's paragraph on what `bottools-core` holds, one changelog entry under Unreleased and the `bottools-core` row of CONTRIBUTING's module table were made to name the typed settings.",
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
            "what": "The new README sentences are wrapped at a wider margin than in the plan. Their words are the plan's.",
            "why": "The rest of that paragraph is wrapped so, and no other line of it changes.",
            "when": "recorded at stage s6, Proof",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#64-readme-changelog-and-contributing"
          }
        ]
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "settings",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The dump of the module's public API holds no `setting` package. `Setting<T>` and its typed access are Stable Core, so the build's check fails until the dump is regenerated.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:307` — `GuildSettingStore`, with no declaration of a `setting` package in the file",
          "`../architecture.md:1033` — `Setting<T>` and typed access are Stable Core",
          "`../architecture.md:1171` — changes that touch the dump land one after the other"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-regenerated",
          "name": "The dump regenerated with this change, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "why": "The new declarations are recorded where a review sees them. No module's version changes in this phase.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The dump is regenerated and grows from 614 to 631 lines, with no line changed.",
            "ref": "plan.md#66-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#66-the-abi-dump-and-the-version",
              "heading": "6.6 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 614 to 631 lines: one block of 17 lines between `ResultsKt` and `storage/AccountLink`, and no line changes. It is 624 lines after s1 (10 added), 629 after s2 (5) and 631 after s3 (2). The block, one row for each line; each of the two classes ends with `}` and an empty line:",
              "hash": "fd05ecfd2540"
            }
          },
          {
            "text": "The version stays at `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#66-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#66-the-abi-dump-and-the-version",
              "heading": "6.6 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` grows from 614 to 631 lines: one block of 17 lines between `ResultsKt` and `storage/AccountLink`, and no line changes. It is 624 lines after s1 (10 added), 629 after s2 (5) and 631 after s3 (2). The block, one row for each line; each of the two classes ends with `}` and an empty line:",
              "hash": "fd05ecfd2540"
            }
          }
        ],
        "defense": "`Setting` and the four functions are Stable Core, so the dump records them, and each stage that adds a public declaration regenerates it and reviews the lines it gained. Nothing is released yet, so the version stays.",
        "steps": [
          {
            "id": "s1.class",
            "what": "Regenerate the dump with the `Setting` class and review it: 624 lines.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`",
            "link": "plan.md#66-the-abi-dump-and-the-version"
          },
          {
            "id": "s2.access",
            "what": "Regenerate it with `read` and `write`: 629 lines.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`",
            "link": "plan.md#66-the-abi-dump-and-the-version"
          },
          {
            "id": "s3.access",
            "what": "Regenerate it with `readFormatted` and `writeParsed`: 631 lines.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`",
            "link": "plan.md#66-the-abi-dump-and-the-version"
          },
          {
            "id": "s6.core",
            "what": "Run the module's whole check with the final dump.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#87-what-to-run-r-1025"
          },
          {
            "id": "s6.reference",
            "what": "Check that the new package reaches the umbrella's jars and the aggregated API reference.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar verifyDocsAggregate`",
            "link": "plan.md#87-what-to-run-r-1025"
          }
        ],
        "tests": [],
        "risks": [
          "The names of the package, the class, the functions and `SettingAccessKt` are fixed for good with the first release",
          "The compiler is a release candidate: the dump is regenerated if the move to 2.5.0 changes a generated name",
          "The configuration unit (#72) regenerates the same dump, so it lands after this one"
        ],
        "source": "plan.md §6.6, §8.7, §9, §11",
        "link": "plan.md#66-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The dump was regenerated after each of the first three stages, from 614 lines to 624, 629 and then 631. All 17 new lines stand in one block, and no other line changed. The umbrella's jars and the aggregated API reference were checked and hold the new package.",
            "state": "as-planned"
          },
          {
            "text": "The version stayed `1.0.0-SNAPSHOT`, and no build file was changed.",
            "state": "as-planned"
          }
        ],
        "files": [
          "bottools-core/api/bottools-core.api"
        ]
      }
    },
    {
      "id": "registry-and-commands",
      "group": "Left for later",
      "name": "The registry of settings and the commands over them",
      "system": "settings",
      "where": "the bot runtime and the command model",
      "gap": {
        "kind": "missing",
        "summary": "No registry lists a bot's settings, describes them, says who may change one or rejects a key declared twice, and no command shows or changes a typed setting. This unit gives both what they need and builds neither.",
        "evidence": [
          "`../architecture.md:147` — the runtime owns the registries; core ships the types they hold",
          "`../architecture.md:1012` — `property<T>(setting)` replaces the earlier property commands in the command model"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "left-to-their-owners",
          "name": "The registry left to the bot runtime (#7) and `property<T>(setting)`, its per-user variant included, to the command model (#5)",
          "verdict": "accepted",
          "why": "A setting's description and who may change it are the registry's policy, and the commands belong with the command model.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The registry stays out because a setting's description, and who may change it, belong to the bot runtime (#7).",
            "ref": "plan.md#no-registry-of-settings",
            "excerpt": {
              "ref": "plan.md#no-registry-of-settings",
              "heading": "No registry of settings",
              "paragraph": "Descriptions, the list of a bot's settings, who may change one and the rejection of a key declared twice belong to the bot runtime (#7).",
              "hash": "f7b69f645b5e"
            }
          },
          {
            "text": "`property<T>(setting)` and a person's own values stay out because they belong to the command model (#5).",
            "ref": "plan.md#no-propertyt-and-no-per-user-values",
            "excerpt": {
              "ref": "plan.md#no-propertyt-and-no-per-user-values",
              "heading": "No `property<T>` and no per-user values",
              "paragraph": "Both belong to the command model (#5). A value of a person is stored through `PluginKvStore` with the same `TextCodec`.",
              "hash": "a1339cc63069"
            }
          },
          {
            "text": "The commands that show and change a guild's settings stay out because they belong to the admin plugin (#13).",
            "ref": "plan.md#no-administrators-commands",
            "excerpt": {
              "ref": "plan.md#no-administrators-commands",
              "heading": "No administrator's commands",
              "paragraph": "They belong to the admin plugin (#13).",
              "hash": "fbbd6600f19e"
            }
          }
        ],
        "defense": "This unit gives the later ones what they build on: a setting that carries its key and codec, and functions that show and change any setting as text. Who may change a setting, how it is described and how it is commanded are decided where the bot, its commands and its plugins are built.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until the registry exists (#7), a key declared twice goes unnoticed: each setting reads the other's text as `Corrupt` or as another value"
        ],
        "source": "plan.md §4, §11",
        "link": "plan.md#no-registry-of-settings"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No registry was added. `Setting` holds no description and no rule about who may change it, and a key declared twice goes unnoticed until the bot runtime's registry rejects it (#7).",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "bf0f44f7ab52"
            }
          },
          {
            "state": "as-planned",
            "text": "No `property<T>(setting)` was added, and a person's own value was given no `Setting`: both stay with the command model (#5), which nothing blocks any more.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "bf0f44f7ab52"
            }
          },
          {
            "state": "as-planned",
            "text": "No command over the settings was added: showing and changing them stays with the admin plugin (#13), through `readFormatted` and `writeParsed`.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "bf0f44f7ab52"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.setting` at Stable Core: the class `Setting`, and `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`. The ABI dump grows from 614 to 631 lines and no line of it changes. The stores behave as they did, and no dependency is added. Nothing is published and the version stays at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the typed settings reach consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "settings",
        "effect": "additive",
        "summary": "Its public API gains the package `setting`, and its ABI dump 17 lines. It asks for no new dependency and no opt-in.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "system": "settings",
        "effect": "additive",
        "summary": "The umbrella's sources and javadoc jars gain the new files, and the aggregated reference on the project site gains the package's page at the next deployment.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The module's check",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`:bottools-core:check` gains 53 test cases, none of them heavy. No build file and no workflow changes.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The configuration unit (#72)",
        "kind": "system",
        "system": null,
        "effect": "none",
        "summary": "It takes nothing from this change. It regenerates the same dump and edits the same three documents on top of it.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The command model (#5)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "It builds `property<T>(setting)` and each guild's prefix on the typed settings. Nothing blocks it any more.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Its registry holds each `Setting<*>` with its description and who may change it. It now waits for #5 and #72 only.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The reaction-roles plugin (#11) and the admin plugin (#13)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The first declares its two settings without a default. The second shows any setting with `readFormatted` and changes it with `writeParsed`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Its import of the earlier data (MagicBot#4) writes the earlier default role and welcome message under the new keys.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Code that writes a typed value or gives a default",
        "need": "required",
        "system": "settings",
        "summary": "Give a value that the setting's codec can hold and read back: any other throws `IllegalArgumentException`, and nothing is stored.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Code that holds a text from a person",
        "need": "required",
        "system": "settings",
        "summary": "Write it with `writeParsed`, which returns a failure for a text that does not parse or cannot be stored. `write` throws for a value that cannot be stored. One case of `writeParsed` throws too (#91): a list whose element codec, a consumer's own, reads an item as a value with an empty stored form.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A module that declares a setting",
        "need": "required",
        "system": "settings",
        "summary": "Declare it once, as a `val` with an initializer, with an immutable default or none. Nothing finds a setting written with a getter or a mutable default.",
        "link": "consequences.md#5-known-gaps"
      },
      {
        "who": "The bot runtime (#7)",
        "need": "required",
        "system": null,
        "summary": "Reject a key declared twice, which this change cannot see.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The property commands under `legacy/`",
        "need": "none",
        "system": null,
        "summary": "No file there changes. The command model (#5) brings `property<T>(setting)` in their place, and they leave with the folder in Phase 17 (#16).",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "Code that uses `GuildSettingStore` directly",
        "need": "none",
        "system": "settings",
        "summary": "Nothing to change: the store stays text in and text out, and refuses the same texts with the same message.",
        "link": "consequences.md#21-this-repository"
      }
    ],
    "api": [
      {
        "surface": "`Setting`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "settings",
        "summary": "One setting of a guild: its key, the codec of its value and an optional default, read through `hasDefault` and `defaultValue()`. It is final and equal only to itself, and its constructor refuses a default that the codec could not read back.",
        "link": "plan.md#52-settingt"
      },
      {
        "surface": "`read` and `write` on `GuildSettingStore`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "settings",
        "summary": "Extension functions in the setting's own type. `read` gives the stored value, else the default, else `NotFound`, and `Corrupt` for a text that does not decode. `write` stores only what the codec reads back. Both throw the cancellation of a caller that is already cancelled, unless the codec refuses the value given to `write` first.",
        "link": "plan.md#54-reading"
      },
      {
        "surface": "`readFormatted` and `writeParsed` on `GuildSettingStore`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "settings",
        "summary": "Extension functions for a setting of any type, in the text a person types and sees. `writeParsed` answers with the shown form of what it stored, and typed text that cannot be stored is a `ValueFormatException`, but for one case of a list (#91), which throws. What a codec throws against its contract reaches the caller unchanged.",
        "link": "plan.md#56-a-persons-text"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "what": "The module's check gains 53 test cases, four more than the plan's 49.",
        "why": "Quality Review 1 found three gaps in the tests, and four cases close them.",
        "when": "at the Correction, answering Quality Review 1",
        "entry": "downstream.2",
        "system": "settings",
        "ref": "final-implementation.md#deviations"
      },
      {
        "what": "`writeParsed` can throw `IllegalArgumentException` for what a person typed, where the plan promises a failure: for a list whose element codec, a consumer's own, reads an item as a value with an empty stored form. Nothing is stored, and no element codec that `TextCodecs` supplies gives such a value.",
        "why": "`TextCodecs.list` accepts such an item in `parse` and refuses the list in `encode`. The defect is in the landed list codec and was found by hand on the final sources; #91 holds it.",
        "when": "#70 landing",
        "entry": "adaptation.1",
        "system": "settings",
        "ref": "consequences.md#5-known-gaps"
      },
      {
        "what": "The API reference of the four functions says what a cancelled caller meets, that where the store's work runs is the store's choice, and that calls may be made at the same time from any thread, as the store allows.",
        "why": "A consumer reads the API reference without the plan, so what a caller of a typed function meets stands there.",
        "when": "#70 landing",
        "entry": "api.1",
        "system": "settings",
        "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-that-of-storedtext-changes-too"
      },
      {
        "what": "The API reference of `readFormatted` and `writeParsed` says that what a codec throws against its contract reaches the caller unchanged. That of `read` and `write` does not say so of theirs.",
        "why": "A consumer reads the API reference without the plan, so what a caller of a typed function meets stands there. The gap on `read` and `write` is recorded with the known gaps.",
        "when": "#70 landing",
        "entry": "api.2",
        "system": "settings",
        "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-that-of-storedtext-changes-too"
      },
      {
        "what": "The API reference of `read` and `writeParsed` says that no message of a failure holds the stored or the typed text, and that a failure of the store can have a cause, whose message is that of the layer below the store.",
        "why": "Whoever logs or shows a failure has to know what it can hold.",
        "when": "#70 landing",
        "entry": "api.1",
        "system": "settings",
        "ref": "final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-that-of-storedtext-changes-too"
      }
    ],
    "dump": {
      "computed": {
        "base": "8224a77",
        "merge": "29de98e",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 614,
            "classes": 68,
            "members": 410
          },
          "after": {
            "lines": 631,
            "classes": 70,
            "members": 421
          },
          "classes": {
            "added": [
              "Setting",
              "SettingAccessKt"
            ],
            "removed": []
          },
          "members": {
            "added": 11,
            "removed": []
          },
          "addedKinds": {
            "final": 2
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
    }
  },
  "tests": {
    "updated": "2026-12-25T02:33:09Z",
    "added": [
      {
        "class": "SettingTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
        "tests": 8,
        "stage": "s1",
        "rows": [
          "setting-type",
          "setting-default",
          "settings-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-25T02:33:09Z"
        }
      },
      {
        "class": "SettingAccessTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
        "tests": 16,
        "stage": "s2",
        "rows": [
          "typed-access",
          "settings-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-25T02:33:09Z"
        }
      },
      {
        "class": "SettingTextAccessTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
        "tests": 16,
        "stage": "s3",
        "rows": [
          "person-text-access",
          "settings-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-25T02:33:09Z"
        }
      },
      {
        "class": "SettingGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/setting/SettingGatingTest.kt",
        "tests": 2,
        "stage": "s4",
        "rows": [
          "setting-default",
          "typed-access",
          "person-text-access",
          "settings-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-25T02:33:09Z"
        }
      },
      {
        "class": "SettingTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
        "tests": 5,
        "stage": "s4",
        "rows": [
          "setting-type",
          "typed-access",
          "person-text-access",
          "settings-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-25T02:33:09Z"
        }
      },
      {
        "class": "SettingPrivacyNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt",
        "tests": 5,
        "stage": "s4",
        "rows": [
          "setting-default",
          "typed-access",
          "person-text-access",
          "settings-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-25T02:33:09Z"
        }
      }
    ],
    "amended": [
      {
        "class": "StoredTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
        "tests": 5,
        "stage": "s3",
        "rows": [
          "person-text-access",
          "settings-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-25T02:33:09Z"
        }
      }
    ],
    "relevant": [],
    "other": {
      "byModule": {
        "bottools-core": {
          "gating": 52,
          "component": 465,
          "integration": 15,
          "deterministic": 78,
          "nonfunctional": 19
        },
        "bottools-data-sqlite": {
          "integration": 39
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
      "note": "the registry of settings, which rejects a key declared twice"
    },
    {
      "issue": 5,
      "note": "`property<T>(setting)`, the prefix of each guild and a person's own values"
    },
    {
      "issue": 13,
      "note": "an administrator's commands over the settings"
    },
    {
      "issue": 91,
      "note": "the list codec's `parse`, which accepts an item that its `encode` then refuses"
    },
    {
      "name": "A public form of the check of a typed value",
      "note": "for a module outside `bottools-core` that stores typed values through a store of its own; the change that needs it adds it"
    },
    {
      "name": "`mapFailure`",
      "note": "the typed read is the first of the two call sites it waits for; the change that brings the second adds it"
    },
    {
      "name": "Shared helpers for the cross-module guards of `bottools-data-sqlite`",
      "note": "one `inBothContexts` and one `assertSuccess`; the change that adds a third guard there makes them"
    },
    {
      "name": "A `format` that takes a locale",
      "note": "the change that needs it adds it"
    },
    {
      "name": "A warning for an ignored `Result`",
      "note": "whether the library marks its operations with `@MustUseReturnValues` is a choice for the whole library; no issue holds it yet"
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
        "what": "On the Row of the typed `read` and `write`, the Considered column showed a write that first checks that the encoded value decodes again as declined, as the phase design had it for the supplied codecs. The plan makes that check for every codec. The option now shown as declined is the one the plan rules out, a write with no check of its own.",
        "when": "2026-12-25",
        "ref": "plan.md#53-the-check-of-a-typed-value"
      },
      {
        "what": "On the Row of the tests, the reason for testing against `InMemoryStorage` ended by saying that no stand-in is needed. The plan writes two by hand, so the reason now stops before that.",
        "when": "2026-12-25",
        "ref": "plan.md#81-shared-support"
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
    "71": "../71-storage-subscriptions-and-erasure/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "settings": "../../../../dashboards/settings/index.html"
    }
  }
}
);
